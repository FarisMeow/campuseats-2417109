import { useEffect, useState } from 'react'

import {
  subscribeToRecent,
  saveRecentItem
} from '../services/recent.js'

export function useRecentlyViewed(uid) {
  const [state, setState] = useState(null)

  useEffect(() => {
    if (!uid) return

    setState({
      uid,
      items: [],
      error: null
    })

    const unsubscribe = subscribeToRecent(
      uid,

      (items) => {
        setState({
          uid,
          items,
          error: null
        })
      },

      (err) => {
        console.error(err)

        setState({
          uid,
          items: [],
          error: err.message
        })
      }
    )

    return unsubscribe

  }, [uid])

  async function addRecentlyViewed(item) {
    if (!uid) return

    try {
      await saveRecentItem(uid, item)

    } catch (err) {
      console.error(
        'Failed to save recently viewed item:',
        err
      )

      setState((previous) => ({
        uid,
        items: previous?.uid === uid
          ? previous.items
          : [],
        error: err.message
      }))
    }
  }

  return {
    recentItems:
      uid && state?.uid === uid
        ? state.items
        : [],

    recentError:
      uid && state?.uid === uid
        ? state.error
        : null,

    addRecentlyViewed
  }
}