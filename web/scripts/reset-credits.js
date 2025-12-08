// Script to reset user credits to trial value (3)
// Usage: node scripts/reset-credits.js <userId>

require('dotenv').config({ path: '.env.local' });

const admin = require('firebase-admin');

// Initialize Firebase Admin
if (!admin.apps.length) {
    const projectId = process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
        admin.initializeApp({
            credential: admin.credential.applicationDefault(),
            projectId,
        });
    } else {
        admin.initializeApp({
            projectId,
        });
    }
}

const db = admin.firestore();

async function resetCredits(userId) {
    if (!userId) {
        console.error('Usage: node scripts/reset-credits.js <userId>');
        process.exit(1);
    }

    try {
        await db.collection('users').doc(userId).set({
            credits: 3,
            creditsResetAt: new Date().toISOString(),
        }, { merge: true });

        console.log(`Credits reset to 3 for user: ${userId}`);
    } catch (error) {
        console.error('Error resetting credits:', error);
        process.exit(1);
    }
}

const userId = process.argv[2];
resetCredits(userId);
