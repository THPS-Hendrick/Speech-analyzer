const { Readable } = require('stream');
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
const ADMIN_EMAIL = 'tom@tomhendrick.com';
const MASTER_TRAINING_STUDY_FOLDER_ID = '11oALOWbgdlmB9kK-RZoryJXpZq-U1PsZ';

async function verifyAdmin(req) {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
        return { ok: false, status: 401, error: 'Missing Authorization token.' };
    }

    const idToken = authHeader.slice(7).trim();
    if (!idToken) {
        return { ok: false, status: 401, error: 'Empty Authorization token.' };
    }

    try {
        const decoded = await admin.auth().verifyIdToken(idToken);
        if (!decoded.email || decoded.email.toLowerCase() !== ADMIN_EMAIL) {
            return { ok: false, status: 403, error: 'Admin privileges required.' };
        }
        return { ok: true, user: decoded };
    } catch (err) {
        console.error('Study auth verification failed:', err.message);
        return { ok: false, status: 401, error: 'Invalid or expired session token.' };
    }
}

function getGoogleAuth() {
    const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        'https://developers.google.com/oauthplayground'
    );
    oauth2Client.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN });
    return oauth2Client;
}

async function getNextParticipantCode() {
    const snap = await db.collection('Clients').get();
    let maxNum = 0;
    snap.forEach((docSnap) => {
        const data = docSnap.data();
        if (data && data.participantCode) {
            const match = String(data.participantCode).match(/^P(\d+)$/i);
            if (match) {
                const n = parseInt(match[1], 10);
                if (!isNaN(n) && n > maxNum) maxNum = n;
            }
        }
    });
    return `P${maxNum + 1}`;
}

async function ensureStudySubfolder(drive, clientRef, clientEmail, clientName) {
    const snap = await clientRef.get();
    const existing = snap.exists ? snap.data() : {};

    if (existing.trainingStudyFolderId && existing.trainingStudyFolderUrl) {
        return {
            folderId: existing.trainingStudyFolderId,
            folderUrl: existing.trainingStudyFolderUrl,
            participantCode: existing.participantCode || (await getNextParticipantCode()),
            createdNow: false
        };
    }

    const participantCode = existing.participantCode || (await getNextParticipantCode());
    const folderName = `${participantCode} - ${clientName}`;

    const folder = await drive.files.create({
        resource: {
            name: folderName,
            mimeType: 'application/vnd.google-apps.folder',
            parents: [MASTER_TRAINING_STUDY_FOLDER_ID]
        },
        fields: 'id, webViewLink'
    });

    const folderId = folder.data.id;
    const folderUrl = folder.data.webViewLink;

    // Share subfolder with participant (non-blocking if external sharing is restricted)
    try {
        await drive.permissions.create({
            fileId: folderId,
            requestBody: {
                type: 'user',
                role: 'writer',
                emailAddress: clientEmail
            },
            sendNotificationEmail: false
        });
    } catch (permErr) {
        console.warn('Subfolder permission notice:', permErr.message);
    }

    const nowIso = new Date().toISOString();
    await clientRef.set({
        name: clientName,
        email: clientEmail,
        participantCode,
        trainingStudyFolderId: folderId,
        trainingStudyFolderUrl: folderUrl,
        tags: admin.firestore.FieldValue.arrayUnion('Training Study'),
        last_contact_date: nowIso,
        activity_log: admin.firestore.FieldValue.arrayUnion({
            type: 'admin',
            action: `Generated Training Study folder (${participantCode})`,
            url: folderUrl,
            timestamp: nowIso
        })
    }, { merge: true });

    return {
        folderId,
        folderUrl,
        participantCode,
        createdNow: true
    };
}

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({
            success: false,
            error: 'Only POST requests allowed',
            message: 'Only POST requests allowed'
        });
    }

    const authResult = await verifyAdmin(req);
    if (!authResult.ok) {
        return res.status(authResult.status).json({
            success: false,
            error: authResult.error,
            message: authResult.error
        });
    }

    const { action, clientEmail, clientName } = req.body || {};
    if (!action || !clientEmail) {
        return res.status(400).json({
            success: false,
            error: 'Missing action or clientEmail.',
            message: 'Missing action or clientEmail.'
        });
    }

    const normalizedEmail = String(clientEmail).trim().toLowerCase();
    const safeName = String(clientName || normalizedEmail).trim();
    const clientRef = db.collection('Clients').doc(normalizedEmail);
    const nowIso = new Date().toISOString();

    try {
        const oauth2Client = getGoogleAuth();

        // ============================================================
        // ACTION 1: CREATE PARTICIPANT SUBFOLDER IN TRAINING STUDY DRIVE
        // ============================================================
        if (action === 'create_study_folder') {
            const drive = google.drive({ version: 'v3', auth: oauth2Client });
            const folderInfo = await ensureStudySubfolder(drive, clientRef, normalizedEmail, safeName);

            return res.status(200).json({
                success: true,
                folderId: folderInfo.folderId,
                folderUrl: folderInfo.folderUrl,
                participantCode: folderInfo.participantCode,
                createdNow: folderInfo.createdNow
            });
        }

        // ============================================================
        // ACTION 2: START INSTANT GOOGLE MEET + CALENDAR EVENT
        // ============================================================
        if (action === 'start_study_meet') {
            const { sessionTitle } = req.body;
            const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

            const start = new Date();
            const end = new Date(start.getTime() + 60 * 60 * 1000);
            const summary = String(sessionTitle || `Training Study Session - ${safeName}`).trim();

            const calRes = await calendar.events.insert({
                calendarId: 'primary',
                resource: {
                    summary,
                    description: `THPS Research Study Recording Session with ${safeName} (${normalizedEmail}).`,
                    start: {
                        dateTime: start.toISOString(),
                        timeZone: 'Australia/Adelaide'
                    },
                    end: {
                        dateTime: end.toISOString(),
                        timeZone: 'Australia/Adelaide'
                    },
                    attendees: [{ email: normalizedEmail }],
                    conferenceData: {
                        createRequest: {
                            requestId: `thps-study-meet-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                            conferenceSolutionKey: { type: 'hangoutsMeet' }
                        }
                    }
                },
                conferenceDataVersion: 1,
                sendUpdates: 'none'
            });

            const meetLink = calRes.data.hangoutLink || '';
            const htmlLink = calRes.data.htmlLink || '';

            await clientRef.set({
                last_contact_date: nowIso,
                activity_log: admin.firestore.FieldValue.arrayUnion({
                    type: 'admin',
                    action: `Started Google Meet for ${summary}`,
                    url: meetLink || htmlLink || null,
                    timestamp: nowIso
                })
            }, { merge: true });

            return res.status(200).json({
                success: true,
                eventId: calRes.data.id,
                meetLink,
                htmlLink
            });
        }

        // ============================================================
        // ACTION 3: UPLOAD FILE (AUDIO / JSON / SIGNED HTML) TO TS DRIVE
        // ============================================================
        if (action === 'upload_study_file') {
            const { fileName, mimeType, base64Content, textContent, logLabel } = req.body;
            if (!fileName || (!base64Content && textContent === undefined)) {
                return res.status(400).json({
                    success: false,
                    error: 'Missing fileName or file content.',
                    message: 'Missing fileName or file content.'
                });
            }

            const drive = google.drive({ version: 'v3', auth: oauth2Client });
            const folderInfo = await ensureStudySubfolder(drive, clientRef, normalizedEmail, safeName);

            const cleanName = String(fileName).replace(/[/\\?%*:|"<>]/g, '_');
            const resolvedMime = mimeType || 'application/octet-stream';
            const fileBuffer = base64Content
                ? Buffer.from(base64Content, 'base64')
                : Buffer.from(String(textContent), 'utf8');

            // Check if a file with the exact same name already exists in this participant's folder
            // (so re-attempting a drill cleanly overwrites the old attempt)
            const escapedQueryName = cleanName.replace(/'/g, "\\'");
            const existingSearch = await drive.files.list({
                q: `'${folderInfo.folderId}' in parents and name = '${escapedQueryName}' and trashed = false`,
                fields: 'files(id, name, webViewLink)',
                pageSize: 1
            });

            let uploadedFile;
            if (existingSearch.data.files && existingSearch.data.files.length > 0) {
                const targetId = existingSearch.data.files[0].id;
                uploadedFile = await drive.files.update({
                    fileId: targetId,
                    media: {
                        mimeType: resolvedMime,
                        body: Readable.from([fileBuffer])
                    },
                    fields: 'id, name, webViewLink'
                });
            } else {
                uploadedFile = await drive.files.create({
                    resource: {
                        name: cleanName,
                        parents: [folderInfo.folderId]
                    },
                    media: {
                        mimeType: resolvedMime,
                        body: Readable.from([fileBuffer])
                    },
                    fields: 'id, name, webViewLink'
                });
            }

            const fileUrl = uploadedFile.data.webViewLink || folderInfo.folderUrl;

            await clientRef.set({
                last_contact_date: nowIso,
                activity_log: admin.firestore.FieldValue.arrayUnion({
                    type: 'admin',
                    action: logLabel || `Uploaded Training Study file: ${cleanName}`,
                    url: fileUrl,
                    timestamp: nowIso
                })
            }, { merge: true });

            return res.status(200).json({
                success: true,
                folderId: folderInfo.folderId,
                folderUrl: folderInfo.folderUrl,
                fileId: uploadedFile.data.id,
                fileName: cleanName,
                fileUrl
            });
        }

        return res.status(400).json({
            success: false,
            error: `Unsupported action: ${action}`,
            message: `Unsupported action: ${action}`
        });
    } catch (error) {
        console.error('Study Action Error:', error);
        const message = error.message || 'Failed to complete Training Study action.';
        return res.status(500).json({
            success: false,
            error: message,
            message
        });
    }
}
