import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDCOBPlWSIzH7GtUAr5PYxoucCO-0ztJ6M",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "winnn-bb0fa.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "winnn-bb0fa",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "winnn-bb0fa.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "506650958892",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:506650958892:web:1e99b50d56c0c208970589",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-RMXHDRYHDQ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);