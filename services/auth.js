import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithCredential,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

/**
 * Register with email & password
 */
export const registerWithEmail = async (email, password, fullName) => {
  try {
    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    await updateProfile(user, { displayName: fullName });

    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      email: user.email,
      displayName: fullName,
      createdAt: new Date().toISOString(),
      role: 'user',
    });

    return { success: true, user };
  } catch (error) {
    let message = 'Registration failed';

    if (error.code === 'auth/email-already-in-use')
      message = 'Email already exists';
    if (error.code === 'auth/invalid-email')
      message = 'Invalid email address';
    if (error.code === 'auth/weak-password')
      message = 'Weak password';

    return { success: false, error: message };
  }
};

/**
 * Login with email & password
 */
export const loginWithEmail = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return { success: true, user: userCredential.user };
  } catch (error) {
    let message = 'Login failed';

    if (error.code === 'auth/user-not-found')
      message = 'No account with this email';
    if (error.code === 'auth/wrong-password')
      message = 'Incorrect password';
    if (error.code === 'auth/invalid-email')
      message = 'Invalid email';

    return { success: false, error: message };
  }
};

/**
 * Firebase Google login (idToken)
 */
export const firebaseLoginWithGoogle = async (idToken) => {
  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const userCredential = await signInWithCredential(auth, credential);
    const user = userCredential.user;

    const ref = doc(db, 'users', user.uid);
    const snap = await getDoc(ref);

    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
        createdAt: new Date().toISOString(),
        role: 'user',
      });
    }

    return { success: true, user };
  } catch (error) {
    return { success: false, error: 'Google login failed' };
  }
};

/**
 * Logout
 */
export const logout = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Auth state listener
 */
export const subscribeToAuthState = (callback) => {
  return onAuthStateChanged(auth, callback);
};

/**
 * Get current user
 */
export const getCurrentUser = () => auth.currentUser;

/**
 * Get user data from Firestore
 */
export const getUserData = async (uid) => {
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) {
      return { success: true, data: snap.data() };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default {
  registerWithEmail,
  loginWithEmail,
  firebaseLoginWithGoogle,
  logout,
  subscribeToAuthState,
  getCurrentUser,
  getUserData,
};
