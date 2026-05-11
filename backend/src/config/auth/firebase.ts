import { FIREBASE_AUTH } from "@shared/interfaces";
import { initializeApp } from "firebase-admin";
import { cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

export const firebaseConfig = [
	{
		provide: FIREBASE_AUTH,
		useFactory: () => {
			const app = initializeApp({
				credential: cert({
					projectId: process.env.FIREBASE_PROJECT_ID,
					privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
					clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
				}),
			});

			return getAuth(app);
		},
	},
];
