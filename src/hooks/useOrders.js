import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'

export function useOrders(uid) {
  const [state, setState] = useState(null)

  useEffect(() => {
    if (!uid) return

    setState({
      uid,
      orders: [],
      loading: true,
      error: null
    })

    const unsubscribe = subscribeToMyOrders(
      uid,

      (data) => {
        setState({
          uid,
          orders: data,
          loading: false,
          error: null
        })
      },

      (err) => {
        setState({
          uid,
          orders: [],
          loading: false,
          error: err.message
        })
      }
    )

    return () => unsubscribe()

  }, [uid])

  if (!uid) {
    return {
      orders: [],
      loading: false,
      error: null
    }
  }

  if (state?.uid !== uid) {
    return {
      orders: [],
      loading: true,
      error: null
    }
  }

  return {
    orders: state.orders,
    loading: state.loading,
    error: state.error
  }
}