// ==========================================
// Firebase Authentication Service
// ==========================================
// Provides sign-in, sign-out, registration, and
// auth state observation via Firebase Auth.

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';
import { UserRole } from '@/types';

// ---- Types ----

export interface FirebaseAuthUser {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  collegeId: string;
  uniqueId: string;
}

// ---- Sign In ----

export async function firebaseSignIn(
  email: string,
  password: string
): Promise<UserCredential> {
  return signInWithEmailAndPassword(auth, email, password);
}

// ---- Register ----

export async function firebaseRegister(
  email: string,
  password: string,
  displayName: string,
  role: UserRole,
  collegeId: string,
  uniqueId: string
): Promise<User> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;

  // Set display name
  await updateProfile(user, { displayName });

  // Store extended profile in Firestore
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email,
    displayName,
    role,
    collegeId,
    uniqueId,
    createdAt: new Date().toISOString(),
  });

  return user;
}

// ---- Sign Out ----

export async function firebaseSignOut(): Promise<void> {
  return signOut(auth);
}

// ---- Fetch User Profile ----

export async function fetchUserProfile(uid: string): Promise<FirebaseAuthUser | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  if (snap.exists()) {
    return snap.data() as FirebaseAuthUser;
  }
  return null;
}

// ---- Auth State Observer ----

export function onAuthChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// Re-export the auth instance for direct access
export { auth };
