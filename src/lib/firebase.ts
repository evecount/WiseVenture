
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-7184802373-9b3cf",
  "appId": "1:674144520029:web:2bd82b76a0e4c7adc4cab4",
  "apiKey": "AIzaSyAnyIJTN6EJv7O1Z3Z5e4tI0qGMifOXkjk",
  "authDomain": "studio-7184802373-9b3cf.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "674144520029"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage };
