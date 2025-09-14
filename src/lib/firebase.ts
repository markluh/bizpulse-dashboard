import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-9866685749-250c8",
  "appId": "1:203847591914:web:6a38635f4c17525ea0f493",
  "storageBucket": "studio-9866685749-250c8.firebasestorage.app",
  "apiKey": "AIzaSyBYXfmwKF3-NaB051vz4nc7_svvTMOnOmg",
  "authDomain": "studio-9866685749-250c8.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "203847591914"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
