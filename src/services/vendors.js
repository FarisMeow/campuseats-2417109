import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Subscribe to all vendors
export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const vendors = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }))

      onData(vendors)
    },
    onError
  )
}

// Subscribe to a single vendor
export function subscribeToVendor(
  vendorId,
  onData,
  onError
) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) =>
      onData(
        snap.exists()
          ? { id: snap.id, ...snap.data() }
          : null
      ),
    onError
  )
}

// TODO 1 completed: Subscribe to vendor menu
export function subscribeToMenu(
  vendorId,
  onData,
  onError
) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data()
        }))
      ),
    onError
  )
}

// Upload existing vendor and menu data
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
   batch.set(doc(db, 'vendors', id), {
  ...vendor,
  approved: true,
  ownerUid: null
})

    for (const { id: itemId, ...item } of menu) {
      batch.set(
        doc(db, 'vendors', id, 'menu', itemId),
        item
      )
    }
  }

  await batch.commit()
}
// Retrieve the current user's shop
export function subscribeToMyVendor(
  uid,
  onData,
  onError
) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const vendors = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }))

      onData(vendors[0] ?? null)
    },
    onError
  )
}

// Retrieve pending vendor applications
export function subscribeToPendingVendors(
  onData,
  onError
) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const vendors = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data()
      }))

      onData(vendors)
    },
    onError
  )
}

// Submit vendor application
export function applyAsVendor(
  user,
  { name, location, openHours }
) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp()
  })
}

// Approve vendor application
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(
    doc(db, 'vendors', vendor.id),
    { approved: true }
  )

  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}

// Update shop opening status
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )

// Add menu item
export async function addMenuItem(vendorId, item) {
  const ref = doc(
    collection(db, 'vendors', vendorId, 'menu')
  )

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true
  })
}

// Update food availability
export const setItemAvailable = (
  vendorId,
  itemId,
  available
) =>
  updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )

// Delete menu item
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )