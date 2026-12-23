import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCjxu7klyiIUBbN62SbZSiJ-Ql3r4ohIiI",
  authDomain: "fooddelivery-80362.firebaseapp.com",
  projectId: "fooddelivery-80362",
  storageBucket: "fooddelivery-80362.firebasestorage.app",
  messagingSenderId: "137619335813",
  appId: "1:137619335813:web:31d066eb0b3cc7b3b757ec",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;