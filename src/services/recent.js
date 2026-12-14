import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Subscribe to recently viewed items
export function subscribeToRecent(uid, onData, onError) {
  const ref = doc(db, 'recent', uid)

  return onSnapshot(
    ref,
    (snapshot) => {
      const items = snapshot.exists()
        ? snapshot.data().items ?? []
        : []

      onData(items.slice(0, 5))
    },
    onError
  )
}

// Save a recently viewed item
export async function saveRecentItem(uid, item) {
  if (!uid || !item?.id) return

  const ref = doc(db, 'recent', uid)

  const newItem = {
    id: item.id,
    name: item.name,
    price: item.price,
    description: item.description ?? '',
    category: item.category ?? '',
    vendorId: item.vendorId ?? '',
    vendorName: item.vendorName ?? '',
    viewedAt: Date.now()
  }

  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref)

    const currentItems = snapshot.exists()
      ? snapshot.data().items ?? []
      : []

    // Remove duplicate items
    const filteredItems = currentItems.filter(
      (existing) =>
        existing.id !== newItem.id ||
        existing.vendorId !== newItem.vendorId
    )

    // Newest item first, maximum five items
    const updatedItems = [
      newItem,
      ...filteredItems
    ].slice(0, 5)

    transaction.set(ref, {
      items: updatedItems,
      updatedAt: serverTimestamp()
    })
  })
}