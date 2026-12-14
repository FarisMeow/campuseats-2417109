import {
  collection,
  doc,
  onSnapshot,
  writeBatch
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Subscribe to all vendors
export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data()
        }))
      ),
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
    batch.set(
      doc(db, 'vendors', id),
      vendor
    )

    for (const { id: itemId, ...item } of menu) {
      batch.set(
        doc(db, 'vendors', id, 'menu', itemId),
        item
      )
    }
  }

  await batch.commit()
}