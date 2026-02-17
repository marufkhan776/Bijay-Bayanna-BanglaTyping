import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCiQy3cJFkLZG9oT_v8zPNmjw1ofSUH05U",
  authDomain: "thunder-214c9.firebaseapp.com",
  projectId: "thunder-214c9",
  storageBucket: "thunder-214c9.firebasestorage.app",
  messagingSenderId: "543229778522",
  appId: "1:543229778522:web:25582ffa4244ffea285663",
  measurementId: "G-5BW8SYRP6V"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    // Re-throw so UI components can handle specific error codes (like unauthorized-domain)
    throw error;
  }
};

export const logout = async () => {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
    throw error;
  }
};