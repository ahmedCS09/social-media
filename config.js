// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, FacebookAuthProvider, signOut, updateProfile, deleteUser } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, onSnapshot, orderBy, serverTimestamp, and, or, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBjGYsN9665OyFBIowi3z2pQ214uFQBqyY",
  authDomain: "project-2-13fb0.firebaseapp.com",
  projectId: "project-2-13fb0",
  storageBucket: "project-2-13fb0.firebasestorage.app",
  messagingSenderId: "837250078508",
  appId: "1:837250078508:web:30730bd605d4674fa43e89",
  measurementId: "G-ECVJ7XMGL4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { getAuth, deleteUser, getDoc, signOut, and, or, createUserWithEmailAndPassword, getFirestore, signInWithEmailAndPassword, db, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, onSnapshot, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, FacebookAuthProvider, orderBy, serverTimestamp, setDoc, updateProfile };