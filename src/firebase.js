// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // Needed for Authentication [cite: 13, 16]
import { getFirestore } from "firebase/firestore"; // Needed for Real-time features [cite: 13, 28]

const firebaseConfig = {
  apiKey: "AIzaSyAVDku8stIfAjtsd6gYONfr_Vu_JFa2LMo",
  authDomain: "real-estate-app-573b8.firebaseapp.com",
  projectId: "real-estate-app-573b8",
  storageBucket: "real-estate-app-573b8.firebasestorage.app",
  messagingSenderId: "739066322347",
  appId: "1:739066322347:web:83979f30d60c171d2806ee"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// MANDATORY EXPORTS: Your other files need these to work
export const auth = getAuth(app); 
export const db = getFirestore(app);