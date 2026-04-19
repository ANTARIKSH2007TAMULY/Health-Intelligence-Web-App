import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db, ensureFirebaseConfigured } from './firebase'

const provider = new GoogleAuthProvider()

export const signup = async ({ name, email, password }) => {
  ensureFirebaseConfigured()
  const response = await createUserWithEmailAndPassword(auth, email, password)
  await setDoc(doc(db, 'users', response.user.uid), {
    name,
    email,
    age: '',
    gender: '',
    sleepGoal: 8,
    hydrationGoal: 2.5,
    activityGoal: 30,
    stressBaseline: 5,
  })
  return response.user
}

export const login = (email, password) => {
  ensureFirebaseConfigured()
  return signInWithEmailAndPassword(auth, email, password)
}
export const loginWithGoogle = () => {
  ensureFirebaseConfigured()
  return signInWithPopup(auth, provider)
}
export const resetPassword = (email) => {
  ensureFirebaseConfigured()
  return sendPasswordResetEmail(auth, email)
}
export const logout = () => {
  ensureFirebaseConfigured()
  return signOut(auth)
}
