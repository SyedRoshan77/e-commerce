// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-dztdhY0i-j9SI2c2Jrv4Rvj7MPhoRUk",
  authDomain: "e-commerce-ef55c.firebaseapp.com",
  projectId: "e-commerce-ef55c",
  storageBucket: "e-commerce-ef55c.firebasestorage.app",
  messagingSenderId: "391048702599",
  appId: "1:391048702599:web:354593e41b6bfb39026622"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;