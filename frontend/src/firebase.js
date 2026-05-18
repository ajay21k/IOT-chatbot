// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
const analytics = getAnalytics(app);
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8k8med8idIrckUNrS1LfIj0Jn1ziA_D0",
  authDomain: "chatbot-2c770.firebaseapp.com",
  projectId: "chatbot-2c770",
  storageBucket: "chatbot-2c770.firebasestorage.app",
  messagingSenderId: "631696817780",
  appId: "1:631696817780:web:a8745f30595aeea08e5b21",
  measurementId: "G-CES3N2YRM3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);