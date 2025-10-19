// src/firebase.js (or similar)
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your project's Firebase configuration
// (This exact object comes from your Firebase Project Settings in the console)
const firebaseConfig = {
  // ... other config details (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId)
  databaseURL: "https://myntra-21f37-default-rtdb.firebaseio.com",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the Realtime Database service
export const database = getDatabase(app);

// Now 'database' can be imported and used in your React components
