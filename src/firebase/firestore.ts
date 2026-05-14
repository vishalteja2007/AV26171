// ==========================================
// Firestore Database Service
// ==========================================
// CRUD operations for all collections: students,
// teachers, performance, attendance, etc.

import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  QueryConstraint,
  DocumentData,
} from 'firebase/firestore';
import { db } from './config';

// ---- Generic CRUD Helpers ----

export async function getDocument<T>(
  collectionName: string,
  docId: string
): Promise<T | null> {
  const snap = await getDoc(doc(db, collectionName, docId));
  if (snap.exists()) {
    return { id: snap.id, ...snap.data() } as T;
  }
  return null;
}

export async function getCollection<T>(
  collectionName: string,
  constraints: QueryConstraint[] = []
): Promise<T[]> {
  const q = query(collection(db, collectionName), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as T));
}

export async function createDocument(
  collectionName: string,
  docId: string,
  data: DocumentData
): Promise<void> {
  await setDoc(doc(db, collectionName, docId), {
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });
}

export async function updateDocument(
  collectionName: string,
  docId: string,
  data: Partial<DocumentData>
): Promise<void> {
  await updateDoc(doc(db, collectionName, docId), {
    ...data,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteDocument(
  collectionName: string,
  docId: string
): Promise<void> {
  await deleteDoc(doc(db, collectionName, docId));
}

// ---- Domain-Specific Queries ----

export async function getStudentsBySection(
  collegeId: string,
  section: string
) {
  return getCollection('students', [
    where('collegeId', '==', collegeId),
    where('section', '==', section),
    orderBy('name'),
  ]);
}

export async function getStudentPerformance(studentId: string) {
  return getCollection('performance', [
    where('studentId', '==', studentId),
    orderBy('date', 'desc'),
  ]);
}

export async function getStudentAttendance(studentId: string) {
  return getCollection('attendance', [
    where('studentId', '==', studentId),
    orderBy('date', 'desc'),
  ]);
}

export async function getTeachersByDepartment(
  collegeId: string,
  department: string
) {
  return getCollection('teachers', [
    where('collegeId', '==', collegeId),
    where('department', '==', department),
  ]);
}

export async function getRecentPerformance(
  studentId: string,
  count: number = 10
) {
  return getCollection('performance', [
    where('studentId', '==', studentId),
    orderBy('date', 'desc'),
    limit(count),
  ]);
}

// Re-export query helpers for consumer flexibility
export { where, orderBy, limit, query, collection, doc };
export { db };
