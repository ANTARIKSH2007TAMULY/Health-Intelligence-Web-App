import { addDoc, collection, getDocs, orderBy, query, where } from 'firebase/firestore'
import { db, ensureFirebaseConfigured } from './firebase'

export const createDailyCheckin = async (payload) => {
  ensureFirebaseConfigured()
  return addDoc(collection(db, 'dailyCheckins'), payload)
}

export const fetchDailyCheckinsByUser = async (userId) => {
  ensureFirebaseConfigured()
  const q = query(collection(db, 'dailyCheckins'), where('userId', '==', userId), orderBy('timestamp', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map((docRef) => ({ id: docRef.id, ...docRef.data() }))
}
