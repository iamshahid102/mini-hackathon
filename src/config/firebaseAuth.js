import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDl5CUvuZc135P2FpJpnzs22j1nPFPhHgg",
  authDomain: "pitch-craft-2b5f0.firebaseapp.com",
  projectId: "pitch-craft-2b5f0",
  storageBucket: "pitch-craft-2b5f0.firebasestorage.app",
  messagingSenderId: "886530775871",
  appId: "1:886530775871:web:52b5dacbbbc6b6d18e518a",
  measurementId: "G-P85D5RGWZ0",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  auth,
};
