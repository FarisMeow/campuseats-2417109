import { useEffect, useState } from 'react'

import {
  subscribeToOpeningHours,
  subscribeToMenuAvailability
} from './openingHoursService.js'

export function useOpeningHours(vendorId) {
  const [state, setState] = useState(null)

  useEffect(() => {
    if (!vendorId) return

    let active = true

    setState({
      vendorId,
      vendor: null,
      menu: [],
      vendorReady: false,
      menuReady: false,
      error: null
    })

    function handleError(err) {
      if (!active) return

      console.error(err)

      setState((prev) => ({
        ...prev,
        error: err.message
      }))
    }

    // Listen to vendor information
    const unsubscribeVendor =
      subscribeToOpeningHours(
        vendorId,

        (data) => {
          if (!active) return

          setState((prev) => ({
            ...prev,
            vendor: data,
            vendorReady: true
          }))
        },

        handleError
      )

    // Listen to menu information
    const unsubscribeMenu =
      subscribeToMenuAvailability(
        vendorId,

        (items) => {
          if (!active) return

          setState((prev) => ({
            ...prev,
            menu: items,
            menuReady: true
          }))
        },

        handleError
      )

    // Stop listeners when leaving the page
    return () => {
      active = false
      unsubscribeVendor()
      unsubscribeMenu()
    }

  }, [vendorId])

  if (!vendorId) {
    return {
      vendor: null,
      menu: [],
      loading: false,
      error: null
    }
  }

  if (state?.vendorId !== vendorId) {
    return {
      vendor: null,
      menu: [],
      loading: true,
      error: null
    }
  }

  return {
    vendor: state.vendor,
    menu: state.menu,

    loading:
      !state.error &&
      (!state.vendorReady || !state.menuReady),

    error: state.error
  }
}