import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
// TODO: Replace with your Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyC3zDF7WkryCbsOLmDjfpx0fPhHEJvcVog",
  authDomain: "x-project-dev-e5a2f.firebaseapp.com",
  projectId: "x-project-dev-e5a2f",
  storageBucket: "x-project-dev-e5a2f.firebasestorage.app",
  messagingSenderId: "44358168387",
  appId: "1:44358168387:web:a726ce51393a26100649f6",
  measurementId: "G-FXWHQJL09N"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export default app;
console.log('🔥 Firestore:', typeof getFirestore);