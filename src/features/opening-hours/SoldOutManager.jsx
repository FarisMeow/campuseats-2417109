import { useState } from 'react'

import {
  updateSoldOutStatus
} from './openingHoursService.js'

function SoldOutManager({ vendorId, menu }) {
  const [updating, setUpdating] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleToggle(item) {
    setUpdating(item.id)
    setMessage('')
    setError('')

    try {
      const newStatus = item.soldOut !== true

      await updateSoldOutStatus(
        vendorId,
        item.id,
        newStatus
      )

      setMessage(
        newStatus
          ? `${item.name} is now sold out.`
          : `${item.name} has been restocked.`
      )

    } catch (err) {
      setError(err.message)

    } finally {
      setUpdating(null)
    }
  }

  return (
    <section className="oh-card">

      <h2>Food Availability</h2>

      <p className="oh-muted">
        Manage the availability of your food items.
      </p>

      {message && (
        <p className="oh-success" role="status">
          {message}
        </p>
      )}

      {error && (
        <p className="oh-error" role="alert">
          {error}
        </p>
      )}

      {menu.length === 0 && (
        <p>No food items found.</p>
      )}

      <div className="oh-menu-list">

        {menu.map((item) => (
          <div
            className="oh-menu-item"
            key={item.id}
          >

            <div>
              <h3>{item.name}</h3>

              <p>
                RM {Number(item.price).toFixed(2)}
              </p>

              <span
                className={
                  item.soldOut
                    ? 'oh-status sold-out'
                    : item.available === false
                      ? 'oh-status sold-out'
                      : 'oh-status available'
                }
              >
                {item.soldOut
                  ? 'Sold out'
                  : item.available === false
                    ? 'Unavailable'
                    : 'Available'}
              </span>
            </div>

            <button
              type="button"
              className={
                item.soldOut
                  ? 'oh-button oh-restock'
                  : 'oh-button oh-sold-out'
              }
              disabled={updating !== null}
              onClick={() => handleToggle(item)}
            >
              {updating === item.id
                ? 'Updating...'
                : item.soldOut
                  ? 'Restock'
                  : 'Mark sold out'}
            </button>

          </div>
        ))}

      </div>

    </section>
  )
}

export default SoldOutManager