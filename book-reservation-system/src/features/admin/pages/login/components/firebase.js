// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyAqVTWYth7picB-A4DeKHCrsigCQWGpOXg",
  authDomain: "library-management-syste-5b6a3.firebaseapp.com",
  projectId: "library-management-syste-5b6a3",
  storageBucket: "library-management-syste-5b6a3.firebasestorage.app",
  messagingSenderId: "321833850825",
  appId: "1:321833850825:web:e09ef478853ffcac883a18",
  measurementId: "G-KRFSZF7MB9"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth(app);

export {app,analytics,auth};