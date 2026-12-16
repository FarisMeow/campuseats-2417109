
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyCTpIK3O_R4JgDsL_5IFqXhVicnFtAXuLQ",
  authDomain: "campuseats-feature-test.firebaseapp.com",
  projectId: "campuseats-feature-test",
  storageBucket: "campuseats-feature-test.firebasestorage.app",
  messagingSenderId: "346680307203",
  appId: "1:346680307203:web:1fe6660ccd9025a128a836"
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
