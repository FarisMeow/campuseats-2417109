
import { useEffect, useState } from 'react'

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'

import { auth } from '../firebase.js'
import { AuthContext } from './auth-context.js'
import {
  ensureUserProfile,
  subscribeToProfile
} from '../services/users.js'

export function AuthProvider({ children }) {

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)

  // Listen for authentication changes
useEffect(() => {
  let stopProfile = () => {}
  let active = true
  let version = 0

  const stopAuth = onAuthStateChanged(
    auth,
    async (firebaseUser) => {
      const currentVersion = ++version

      stopProfile()
      setUser(firebaseUser)
      setProfile(null)

      if (!firebaseUser) {
        setLoading(false)
        return
      }

      setLoading(true)

      try {
        await ensureUserProfile(firebaseUser)
      } catch (err) {
        console.error(err)
      }

      if (!active || currentVersion !== version) return

      stopProfile = subscribeToProfile(
        firebaseUser.uid,

        (p) => {
          setProfile(p)
          setLoading(false)
        },

        (err) => {
          console.error(err)
          setLoading(false)
        }
      )
    }
  )

  return () => {
    active = false
    stopAuth()
    stopProfile()
  }
}, [])

  // Register a new user
  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    await updateProfile(credential.user, {
      displayName: name
    })

    await ensureUserProfile(credential.user, name)

    setUser({
      ...credential.user,
      displayName: name
    })
  }

  // Login with email and password
  function login(email, password) {
    return signInWithEmailAndPassword(
      auth,
      email,
      password
    )
  }

  // Login with Google
  function loginWithGoogle() {
    return signInWithPopup(
      auth,
      new GoogleAuthProvider()
    )
  }

  // Logout
  function logout() {
    return signOut(auth)
  }

  const role = profile?.role ?? null

const value = {
  user,
  profile,
  role,
  loading,
  register,
  login,
  loginWithGoogle,
  logout
}

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
