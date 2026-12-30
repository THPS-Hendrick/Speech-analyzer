const { google } = require('googleapis');
process.env.TZ = 'Australia/Adelaide';

function parseCalendarBoundary(boundary) {
    if (!boundary) return null;
    if (boundary.dateTime) return new Date(boundary.dateTime);
    if (boundary.date) {
        const parts = boundary.date.split('-').map(Number);
        if (parts.length === 3) {
            return new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0, 0);
        }
    }
    return null;
}

function isValidFunFridayClass(event) {
    const summary = String(event.summary || '').toLowerCase();
    const isCancelledLabel =
        summary.includes('no fun friday') ||
        summary.includes('cancelled') ||
        summary.includes('canceled') ||
        summary.includes('holiday');
    return summary.includes('fun friday') && !isCancelledLabel;
}

function isBlockingEvent(event) {
    if (event.status === 'cancelled') return false;
    if (isValidFunFridayClass(event)) return false;

    const summary = String(event.summary || '').toLowerCase();
    if (event.eventType === 'outOfOffice') return true;
    if (
        summary.includes('no fun friday') ||
        summary.includes('holiday') ||
        summary.includes('cancelled') ||
        summary.includes('canceled')
    ) {
        return true;
    }
    // Normal Busy events (default transparency is 'opaque')
    return event.transparency !== 'transparent';
}

module.exports = async function handler(req, res) {
    const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        'https://developers.google.com/oauthplayground'
    );
    oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    try {
        const timeZone = 'Australia/Adelaide';
        const now = new Date();

        // 90-day window to collect up to 10 open Fridays
        const timeMin = new Date(now);
        const timeMax = new Date(now);
        timeMax.setDate(timeMax.getDate() + 90);

        const eventsResponse = await calendar.events.list({
            calendarId: 'primary',
            timeMin: timeMin.toISOString(),
            timeMax: timeMax.toISOString(),
            singleEvents: true,
            showDeleted: false,
            orderBy: 'startTime',
            maxResults: 2500,
            timeZone: timeZone
        });

        const items = eventsResponse.data.items || [];
        const blockingRanges = [];

        for (const ev of items) {
            if (!isBlockingEvent(ev)) continue;
            const start = parseCalendarBoundary(ev.start);
            const end = parseCalendarBoundary(ev.end);
            if (start && end) {
                blockingRanges.push({ start, end });
            }
        }

        const availableSlots = [];
        const currentDay = new Date(timeMin);
        currentDay.setHours(0, 0, 0, 0);

        while (availableSlots.length < 10 && currentDay <= timeMax) {
            // STRICTLY FRIDAYS ONLY (5 is Friday)
            if (currentDay.getDay() === 5) {
                const slotStart = new Date(currentDay);
                slotStart.setHours(12, 0, 0, 0); // 12:00 PM Adelaide

                const slotEnd = new Date(slotStart);
                slotEnd.setHours(13, 0, 0, 0); // 1:00 PM Adelaide

                if (slotStart > now) {
                    const isBusy = blockingRanges.some(block => {
                        return slotStart < block.end && slotEnd > block.start;
                    });

                    if (!isBusy) {
                        availableSlots.push({
                            date: slotStart.toLocaleDateString('en-AU', { weekday: 'short', month: 'short', day: 'numeric' }),
                            iso: slotStart.toISOString()
                        });
                    }
                }
            }
            currentDay.setDate(currentDay.getDate() + 1);
        }

        res.status(200).json({ success: true, slots: availableSlots });
    } catch (error) {
        console.error('Calendar Error:', error);
        res.status(500).json({ success: false, error: error.message });
    }
};
