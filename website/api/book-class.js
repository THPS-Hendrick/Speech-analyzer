const { google } = require('googleapis');
const admin = require('firebase-admin');

// Initialize Firebase Admin once per serverless container
if (!admin.apps.length) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    if (serviceAccount.private_key) {
        serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
    }
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();

function isFunFridaysEvent(event) {
    if (!event || event.status === 'cancelled') return false;
    const summary = String(event.summary || '').toLowerCase();
    const isCancelledLabel =
        summary.includes('no fun friday') ||
        summary.includes('cancelled') ||
        summary.includes('canceled') ||
        summary.includes('holiday');
    return summary.includes('fun friday') && !isCancelledLabel;
}

async function findOrCreateFridayEvent(calendar, startTime, cleanEmail, cleanName) {
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);
    const searchStart = new Date(startTime.getTime() - 5 * 60 * 1000);
    const searchEnd = new Date(endTime.getTime() + 5 * 60 * 1000);

    const listRes = await calendar.events.list({
        calendarId: 'primary',
        timeMin: searchStart.toISOString(),
        timeMax: searchEnd.toISOString(),
        singleEvents: true,
        showDeleted: false,
        timeZone: 'Australia/Adelaide'
    });

    const existingEvent = (listRes.data.items || []).find(isFunFridaysEvent);

    if (existingEvent) {
        const existingAttendees = Array.isArray(existingEvent.attendees) ? existingEvent.attendees : [];
        const alreadyInvited = existingAttendees.some(
            a => a.email && a.email.trim().toLowerCase() === cleanEmail.toLowerCase()
        );
        const needsMeet = !existingEvent.hangoutLink;
        const needsPrivacyUpdate = existingEvent.guestsCanSeeOtherGuests !== false;

        let finalEvent = existingEvent;
        if (!alreadyInvited || needsMeet || needsPrivacyUpdate) {
            const updatedAttendees = alreadyInvited
                ? existingAttendees
                : existingAttendees.concat([{ email: cleanEmail, displayName: cleanName }]);

            const patchPayload = {
                attendees: updatedAttendees,
                guestsCanSeeOtherGuests: false
            };

            if (needsMeet) {
                patchPayload.conferenceData = {
                    createRequest: {
                        requestId: 'fun-friday-' + startTime.getTime() + '-' + Date.now(),
                        conferenceSolutionKey: { type: 'hangoutsMeet' }
                    }
                };
            }

            const patchRes = await calendar.events.patch({
                calendarId: 'primary',
                eventId: existingEvent.id,
                conferenceDataVersion: needsMeet ? 1 : undefined,
                sendUpdates: alreadyInvited ? 'none' : 'all',
                resource: patchPayload
            });
            finalEvent = patchRes.data;
        }

        return {
            eventId: finalEvent.id,
            summary: finalEvent.summary || 'THPS Fun Fridays: Online Public Speaking Class',
            meetLink: finalEvent.hangoutLink || '',
            htmlLink: finalEvent.htmlLink || ''
        };
    }

    const eventPayload = {
        summary: 'THPS Fun Fridays: Online Public Speaking Class',
        description:
            'Interactive 60-minute Fun Fridays practice class using the Mic-Check App (https://www.tomhendrick.com/services/mic-check-app).',
        start: {
            dateTime: startTime.toISOString(),
            timeZone: 'Australia/Adelaide'
        },
        end: {
            dateTime: endTime.toISOString(),
            timeZone: 'Australia/Adelaide'
        },
        attendees: [{ email: cleanEmail, displayName: cleanName }],
        guestsCanSeeOtherGuests: false,
        conferenceData: {
            createRequest: {
                requestId: 'fun-friday-' + startTime.getTime() + '-' + Date.now(),
                conferenceSolutionKey: { type: 'hangoutsMeet' }
            }
        }
    };

    const insertRes = await calendar.events.insert({
        calendarId: 'primary',
        resource: eventPayload,
        conferenceDataVersion: 1,
        sendUpdates: 'all'
    });

    return {
        eventId: insertRes.data.id,
        summary: insertRes.data.summary,
        meetLink: insertRes.data.hangoutLink || '',
        htmlLink: insertRes.data.htmlLink || ''
    };
}

module.exports = async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method Not Allowed' });
    }

    const { name, email, selectedIsos } = req.body || {};

    if (!name || !email || !Array.isArray(selectedIsos) || selectedIsos.length === 0) {
        return res.status(400).json({ success: false, error: 'Missing required class booking fields.' });
    }

    try {
        const cleanName = String(name).trim();
        const cleanEmail = String(email).trim();
        const clientId = cleanEmail.toLowerCase();
        const uniqueIsos = Array.from(new Set(selectedIsos)).slice(0, 10);

        const oauth2Client = new google.auth.OAuth2(
            process.env.GOOGLE_CLIENT_ID,
            process.env.GOOGLE_CLIENT_SECRET,
            'https://developers.google.com/oauthplayground'
        );
        oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
        const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

        const bookings = [];
        const syncedClassesUpdates = {};
        const validIsos = [];

        for (const iso of uniqueIsos) {
            const startTime = new Date(iso);
            if (isNaN(startTime.getTime())) continue;

            const ev = await findOrCreateFridayEvent(calendar, startTime, cleanEmail, cleanName);
            validIsos.push(startTime.toISOString());
            syncedClassesUpdates[ev.eventId] = {
                summary: ev.summary,
                start: startTime.toISOString()
            };
            bookings.push({
                date: startTime.toLocaleDateString('en-AU', {
                    timeZone: 'Australia/Adelaide',
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric'
                }),
                iso: startTime.toISOString(),
                meetLink: ev.meetLink,
                htmlLink: ev.htmlLink
            });
        }

        if (bookings.length === 0) {
            return res.status(400).json({ success: false, error: 'No valid class dates provided.' });
        }

        const nowIso = new Date().toISOString();
        const readableDates = bookings.map(b => b.date).join(', ');
        const clientRef = db.collection('Clients').doc(clientId);

        await clientRef.set({
            name: cleanName,
            email: cleanEmail,
            tags: admin.firestore.FieldValue.arrayUnion('Fun Fridays Class'),
            stage: 'Online Classes',
            manualStageOverride: null,
            bookedDates: admin.firestore.FieldValue.arrayUnion(...validIsos),
            syncedClasses: syncedClassesUpdates,
            last_contact_date: nowIso,
            activity_log: admin.firestore.FieldValue.arrayUnion({
                type: 'client',
                action: 'Booked Online Class (' + bookings.length + '): ' + readableDates,
                timestamp: nowIso
            })
        }, { merge: true });

        return res.status(200).json({
            success: true,
            bookings: bookings,
            meetLink: bookings[0].meetLink
        });
    } catch (error) {
        console.error('Fun Fridays Booking Error:', error);
        return res.status(500).json({ success: false, error: 'Failed to book classes: ' + error.message });
    }
};
