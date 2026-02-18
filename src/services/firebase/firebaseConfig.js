import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAUmAJ9Fn605LavJjuVGvcjYdBYjWA2zKg",
  authDomain: "ecommerce-react-520c4.firebaseapp.com",
  projectId: "ecommerce-react-520c4",
  storageBucket: "ecommerce-react-520c4.firebasestorage.app",
  messagingSenderId: "167391150700",
  appId: "1:167391150700:web:0fdecd2e3842d0a89cce49",
  measurementId: "G-1G0N51HVT2"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);