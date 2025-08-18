import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration

const firebaseConfig = {

  apiKey: "AIzaSyDZHXYgkMSdjnsIUDC_msknavkgx6_9XNs",

  authDomain: "react-firebase-e0e8f.firebaseapp.com",

  projectId: "react-firebase-e0e8f",

  storageBucket: "react-firebase-e0e8f.firebasestorage.app",

  messagingSenderId: "318308435564",

  appId: "1:318308435564:web:99135c274ce4bea0be3a49"

};


// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore();
export const auth = getAuth(app)
