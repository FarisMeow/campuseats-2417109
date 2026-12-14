import { useEffect, useState } from 'react'
import {
  subscribeToVendor,
  subscribeToMenu
} from '../services/vendors.js'

export function useVendor(vendorId) {
  const [state, setState] = useState(null)

  useEffect(() => {
    if (!vendorId) return

    let active = true

    const initial = {
      vendorId,
      vendor: undefined,
      menu: [],
      menuReady: false,
      error: null
    }

    setState(initial)

    function update(patch) {
      if (active) {
        setState((prev) => ({
          ...prev,
          ...patch
        }))
      }
    }

    const onError = (err) =>
      update({ error: err.message })

    // Subscribe to selected vendor
    const stopVendor = subscribeToVendor(
      vendorId,
      (vendor) => update({ vendor }),
      onError
    )

    // Subscribe to selected vendor's menu
    const stopMenu = subscribeToMenu(
      vendorId,
      (menu) => update({
        menu,
        menuReady: true
      }),
      onError
    )

    // Clean up Firestore listeners
    return () => {
      active = false
      stopVendor()
      stopMenu()
    }

  }, [vendorId])

  // Handle when no vendor is selected
  if (!vendorId) {
    return {
      vendor: null,
      menu: [],
      loading: false,
      error: null
    }
  }

  // Wait for the newly selected vendor
  if (state?.vendorId !== vendorId) {
    return {
      vendor: undefined,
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
      (
        state.vendor === undefined ||
        !state.menuReady
      ),
    error: state.error
  }
}