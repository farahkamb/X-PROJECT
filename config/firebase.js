import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCq6KlkD9K6eb6nf28nJoj5JByYdebd9o0",
  authDomain: "agrifleet-bfb9a.firebaseapp.com",
  projectId: "agrifleet-bfb9a",
  storageBucket: "agrifleet-bfb9a.firebasestorage.app",
  messagingSenderId: "653676360222",
  appId: "1:653676360222:web:8bbbfd023bcc634c96b40f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
