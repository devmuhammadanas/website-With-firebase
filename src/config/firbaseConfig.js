// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  
  apiKey: "AIzaSyAu5h0xfq_ZWRnUXSPoDRaEf6mXOg4H9vA",
  authDomain: "my-website-1e691.firebaseapp.com",
  projectId: "my-website-1e691",
  storageBucket: "my-website-1e691.firebasestorage.app",
  messagingSenderId: "770101283535",
  appId: "1:770101283535:web:978af39bddb94e472485ba",
  measurementId: "G-V4PXE04L12"


  // apiKey: process.env.REACT_APP_FIREBASE_apiKey,
  // authDomain: process.env.REACT_APP_FIREBASE_authDomain,
  // projectId: process.env.REACT_APP_FIREBASE_projectId,
  // storageBucket: process.env.REACT_APP_FIREBASE_storageBucket,
  // messagingSenderId: process.env.REACT_APP_FIREBASE_messagingSenderId,
  // appId: process.env.REACT_APP_FIREBASE_appId,
  // measurementId: process.envREACT_APP_FIREBASE_measurementId


};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)
const fireStore = getFirestore(app);


export { analytics, auth, fireStore }