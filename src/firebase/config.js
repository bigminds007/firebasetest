// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCYxwjpzx-H6QmUzocvdFKl3dSBMVY99gw",
  authDomain: "lavidatrip.firebaseapp.com",
  projectId: "lavidatrip",
  storageBucket: "lavidatrip.firebasestorage.app",
  messagingSenderId: "905445652844",
  appId: "1:905445652844:web:bf278cced39d70471adb49",
  measurementId: "G-T7X3GDNK6K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser environment)
let analytics;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (error) {
    console.warn('Analytics initialization failed:', error);
  }
}

// Initialize and export Auth
export const auth = getAuth(app);