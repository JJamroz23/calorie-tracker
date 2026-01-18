import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCj3QvCxwLy06mfFwin5W5F0mBujkhiZw0",
  authDomain: "calorie-track-app-antigrav.firebaseapp.com",
  projectId: "calorie-track-app-antigrav",
  storageBucket: "calorie-track-app-antigrav.firebasestorage.app",
  messagingSenderId: "185193997518",
  appId: "1:185193997518:web:38237ac8e797eba9159c9f",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
