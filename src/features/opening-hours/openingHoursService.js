import {
  doc,
  collection,
  updateDoc,
  onSnapshot
} from 'firebase/firestore'

import { db } from '../../firebase.js'

// Update shop opening hours
export async function updateOpeningHours(
  vendorId,
  openingTime,
  closingTime
) {
  if (!vendorId) {
    throw new Error('Vendor ID is missing.')
  }

  const validTime = /^([01]\d|2[0-3]):[0-5]\d$/

  if (
    !validTime.test(openingTime) ||
    !validTime.test(closingTime)
  ) {
    throw new Error('Please enter valid opening and closing times.')
  }

  if (openingTime >= closingTime) {
    throw new Error('Closing time must be after opening time.')
  }

  const vendorRef = doc(
    db,
    'vendors',
    vendorId
  )

  await updateDoc(vendorRef, {
    openHours: `${openingTime} - ${closingTime}`
  })
}

// Update food sold-out status
export async function updateSoldOutStatus(
  vendorId,
  itemId,
  soldOut
) {
  if (!vendorId || !itemId) {
    throw new Error('Vendor or item ID is missing.')
  }

  if (typeof soldOut !== 'boolean') {
    throw new Error('Invalid sold-out status.')
  }

  const itemRef = doc(
    db,
    'vendors',
    vendorId,
    'menu',
    itemId
  )

  await updateDoc(itemRef, {
    soldOut: soldOut
  })
}

// Listen to vendor information
export function subscribeToOpeningHours(
  vendorId,
  onData,
  onError
) {
  const vendorRef = doc(
    db,
    'vendors',
    vendorId
  )

  return onSnapshot(
    vendorRef,
    (snapshot) => {
      const vendor = snapshot.exists()
        ? {
            ...snapshot.data(),
            id: snapshot.id
          }
        : null

      onData(vendor)
    },
    onError
  )
}

// Listen to menu availability
export function subscribeToMenuAvailability(
  vendorId,
  onData,
  onError
) {
  const menuRef = collection(
    db,
    'vendors',
    vendorId,
    'menu'
  )

  return onSnapshot(
    menuRef,
    (snapshot) => {
      const items = snapshot.docs.map(
        (item) => ({
          ...item.data(),
          id: item.id
        })
      )

      onData(items)
    },
    onError
  )
}