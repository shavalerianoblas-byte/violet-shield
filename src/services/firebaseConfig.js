import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // Estos datos los obtienes al crear tu proyecto en Firebase Console
  apiKey: "TU_API_KEY",
  authDomain: "violet-shield.firebaseapp.com",
  projectId: "violet-shield",
  storageBucket: "violet-shield.appspot.com",
  messagingSenderId: "TU_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);