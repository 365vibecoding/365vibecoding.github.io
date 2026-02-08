import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC5t6K7NOCMHiTzvbIbHun4KhHX72JZaik",
  authDomain: "vibecoding-b4f37.firebaseapp.com",
  projectId: "vibecoding-b4f37",
  storageBucket: "vibecoding-b4f37.firebasestorage.app",
  messagingSenderId: "364339660423",
  appId: "1:364339660423:web:f869515b67ab58b17c1a22",
  measurementId: "G-9BQK9EQ2QQ"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);