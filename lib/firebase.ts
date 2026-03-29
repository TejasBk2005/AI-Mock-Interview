import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCf6R96sjGVghYeQE6pvtpS-YNCl2AUZMw",
  authDomain: "ai-interview-b9976.firebaseapp.com",
  projectId: "ai-interview-b9976",
  storageBucket: "ai-interview-b9976.firebasestorage.app",
  messagingSenderId: "18141409188",
  appId: "1:18141409188:web:17a10546740f7279559b31",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
