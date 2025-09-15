
import { initializeApp } from 'firebase/app';

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-294795353-245ad",
  "appId": "1:929870913162:web:770f1dc375cdcbd58a9773",
  "storageBucket": "studio-294795353-245ad.firebasestorage.app",
  "apiKey": "AIzaSyCp29G50ghclxkv9CF-pl_ZpE0uNTPIqXs",
  "authDomain": "studio-294795353-245ad.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "929870913162"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };
