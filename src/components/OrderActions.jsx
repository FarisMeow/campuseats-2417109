import { useState } from 'react'
import {
  changePickupTime,
  cancelOrder
} from '../services/orders.js'

function OrderActions({ order }) {
  const [time, setTime] = useState(order.pickupTime)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  // Change pickup time
  async function handleSaveTime() {
    setError('')

    if (!time || time < '07:00' || time > '22:00') {
      setError(
        'Pickup must be between 7:00 am and 10:00 pm.'
      )
      return
    }

    setBusy(true)

    try {
      await changePickupTime(order.id, time)
    } catch (err) {
      setError(
        `Could not change the time: ${err.message}`
      )
    } finally {
      setBusy(false)
    }
  }

  // Cancel order
  async function handleCancel() {
    setError('')

    const ok = window.confirm(
      `Cancel your order from ${order.vendorName}?`
    )

    if (!ok) return

    setBusy(true)

    try {
      await cancelOrder(order.id)
    } catch (err) {
      setError(
        `Could not cancel the order: ${err.message}`
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="order-actions">

      <label htmlFor={`time-${order.id}`}>
        Pickup
      </label>

      <input
        id={`time-${order.id}`}
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        disabled={busy}
      />

      <button
        type="button"
        className="btn btn-small"
        onClick={handleSaveTime}
        disabled={
          busy || time === order.pickupTime
        }
      >
        Save time
      </button>

      <button
        type="button"
        className="link danger"
        onClick={handleCancel}
        disabled={busy}
      >
        Cancel order
      </button>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

    </div>
  )
}

export default OrderActions