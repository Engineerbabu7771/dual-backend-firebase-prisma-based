/* eslint-disable no-console */
/* eslint-disable @typescript-eslint/no-explicit-any */
import admin from "firebase-admin";


import logger from "../shared/logger/logger.js";

import { env } from "./env.config.js";


console.time("🔥 Firebase Admin total init time");

if (!admin.apps.length) {
    try {
        admin.initializeApp({
            credential: admin.credential.cert({
                projectId: env.FIREBASE_PROJECT_ID,
                clientEmail: env.FIREBASE_CLIENT_EMAIL,
                privateKey: env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
            }),
        });

        logger.info("✅ Firebase Admin initialized successfully");


    } catch (err) {
        logger.error(`❌ Firebase initialization failed: ${err as any}`);
    }
}

export const authAdmin = admin.auth();
export const firestore = admin.firestore();
export const messaging = admin.messaging();
