import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db, ensureFirebaseConfigured } from './firebase'

export const createLog = (payload) => {
  ensureFirebaseConfigured()
  return addDoc(collection(db, 'logs'), payload)
}

export const updateLog = (id, payload) => {
  ensureFirebaseConfigured()
  return updateDoc(doc(db, 'logs', id), payload)
}

export const deleteLog = (id) => {
  ensureFirebaseConfigured()
  return deleteDoc(doc(db, 'logs', id))
}

export const fetchLogsByUser = async (userId) => {
  ensureFirebaseConfigured()
  const logsQuery = query(collection(db, 'logs'), where('userId', '==', userId), orderBy('timestamp', 'desc'))
  const snapshot = await getDocs(logsQuery)
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
}
