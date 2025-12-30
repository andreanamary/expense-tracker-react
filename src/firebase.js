// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyATZFUyGel1taiJHSzPLWT6d_ij6-4PXTc",
  authDomain: "expense-tracker-d27c5.firebaseapp.com",
  projectId: "expense-tracker-d27c5",
  storageBucket: "expense-tracker-d27c5.firebasestorage.app",
  messagingSenderId: "585429641570",
  appId: "1:585429641570:web:147b1507f902860c66643b",
  measurementId: "G-WZMCF55G4W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
