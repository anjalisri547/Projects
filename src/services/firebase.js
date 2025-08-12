import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig={
    apiKey: "AIzaSyDLTV4-k6q1KG8aMlezPPAZGfGH8kF2gXA",
  authDomain: "app-67f8d.firebaseapp.com",
  projectId: "app-67f8d",
  storageBucket: "app-67f8d.firebasestorage.app",
  messagingSenderId: "1088807457306",
  appId: "1:1088807457306:web:f3a3e7f0bb182f378bf7a3",
  databaseURL:"https://app-67f8d-default-rtdb.firebaseio.com"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
