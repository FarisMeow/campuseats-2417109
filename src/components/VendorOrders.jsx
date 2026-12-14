import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToVendorOrders,
  updateOrderStatus,
  STATUSES
} from '../services/orders.js'

import { Loading } from './Status.jsx'

function VendorOrders({ ownerUid }) {
  const {
    data: orders,
    loading,
    error
  } = useSubscription(
    subscribeToVendorOrders,
    [ownerUid],
    []
  )

  const [message, setMessage] = useState('')

  const active = orders.filter(
    (order) => order.status !== 'Collected'
  )

  async function handleStatus(orderId, next) {
    setMessage('')

    try {
      await updateOrderStatus(orderId, next)
    } catch (err) {
      setMessage(err.message)
    }
  }

  if (loading) return <Loading />

  if (error) {
    return <p role="alert">{error}</p>
  }

  return (
    <div className="card">

      <h3>
        Incoming orders ({active.length})
      </h3>

      {message && (
        <p role="alert">{message}</p>
      )}

      {active.length === 0 && (
        <p className="muted">
          No incoming orders.
        </p>
      )}

      <ul className="cart-list">

        {active.map((order) => {

          const next =
            STATUSES[
              STATUSES.indexOf(order.status) + 1
            ]

          return (
            <li
              key={order.id}
              className="cart-line"
            >

              <p className="cart-name">
                {order.studentName}
              </p>

              <p>
                Pickup: {order.pickupTime}
              </p>

              <p>
                Mahallah: {order.mahallah}
              </p>

              <p className="muted">
                {order.items.map(
                  (item) =>
                    `${item.qty} × ${item.name}`
                ).join(', ')}
              </p>

              <p>
                Total: RM {Number(order.total).toFixed(2)}
              </p>

              <p className="tag">
                {order.status}
              </p>

              {next && (
                <button
                  className="btn btn-small"
                  onClick={() =>
                    handleStatus(order.id, next)
                  }
                >
                  Mark {next}
                </button>
              )}

            </li>
          )
        })}

      </ul>

    </div>
  )
}

export default VendorOrders