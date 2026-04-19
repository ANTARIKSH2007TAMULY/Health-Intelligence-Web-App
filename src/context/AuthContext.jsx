/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
import { createContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import toast from 'react-hot-toast'
import { auth } from '../services/firebase'
import * as authService from '../services/authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return () => {}
    }
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser)
      setLoading(false)
    })
    return unsub
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      login: async (email, password) => {
        try {
          await authService.login(email, password)
          toast.success('Welcome back.')
        } catch (error) {
          toast.error(error.message)
          throw error
        }
      },
      signup: async (payload) => {
        try {
          await authService.signup(payload)
          toast.success('Account created successfully.')
        } catch (error) {
          toast.error(error.message)
          throw error
        }
      },
      googleLogin: async () => {
        try {
          await authService.loginWithGoogle()
          toast.success('Signed in with Google.')
        } catch (error) {
          toast.error(error.message)
          throw error
        }
      },
      resetPassword: authService.resetPassword,
      logout: async () => {
        await authService.logout()
        toast.success('Signed out.')
      },
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
