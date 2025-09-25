import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyDX8Fq_acYLwcbw11jDaYugwTNhGPKcyHw",
    authDomain: "book-reservation-system-310db.firebaseapp.com",
    projectId: "book-reservation-system-310db",
    storageBucket: "book-reservation-system-310db.firebasestorage.app",
    messagingSenderId: "1043193517715",
    appId: "1:1043193517715:web:a938929f61ea004e46df66"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
export const auth = getAuth(app);