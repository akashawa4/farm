// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuwBpg2w7S245CD_nomSU3PHhmqbRTy30",
  authDomain: "frarming-af99a.firebaseapp.com",
  projectId: "frarming-af99a",
  storageBucket: "frarming-af99a.firebasestorage.app",
  messagingSenderId: "407553732292",
  appId: "1:407553732292:web:1ebc12f4afe2ec4de8e391",
  measurementId: "G-S74LT928Q0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services (only the ones we need)
const db = getFirestore(app);
const storage = getStorage(app);

// Export Firebase services for use in other components
export { app, db, storage };

// Export default app instance
export default app;
