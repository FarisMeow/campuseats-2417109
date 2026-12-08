import { useState } from 'react'

export function useRecentlyViewed(uid) {
  const [revision, setRevision] = useState(0)

  const key = uid ? `ce-recent-${uid}` : null

  function readItems() {
    if (!key) return []

    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]')
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  }

  const recentItems = readItems()

  function addRecentlyViewed(item) {
    if (!key) return

    const updated = [
      item,
      ...readItems().filter(
        (previous) => previous.id !== item.id
      )
    ].slice(0, 5)

    localStorage.setItem(key, JSON.stringify(updated))
    setRevision((previous) => previous + 1)
  }

  return {
    recentItems,
    addRecentlyViewed
  }
}