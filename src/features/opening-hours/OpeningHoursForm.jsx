import { useState } from 'react'

import {
  updateOpeningHours
} from './openingHoursService.js'

function OpeningHoursForm({ vendor }) {
  const [openingTime, setOpeningTime] =
    useState('07:00')

  const [closingTime, setClosingTime] =
    useState('22:00')

  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    setMessage('')
    setError('')
    setSaving(true)

    try {
      await updateOpeningHours(
        vendor.id,
        openingTime,
        closingTime
      )

      setMessage(
        'Opening hours updated successfully!'
      )

    } catch (err) {
      setError(err.message)

    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="oh-card">

      <h2>Opening Hours</h2>

      <p className="oh-muted">
        Current hours: {vendor.openHours}
      </p>

      <form onSubmit={handleSubmit}>

        <div className="oh-time-grid">

          <div>
            <label htmlFor="openingTime">
              Opening time
            </label>

            <input
              id="openingTime"
              type="time"
              value={openingTime}
              onChange={(event) =>
                setOpeningTime(event.target.value)
              }
              required
            />
          </div>

          <div>
            <label htmlFor="closingTime">
              Closing time
            </label>

            <input
              id="closingTime"
              type="time"
              value={closingTime}
              onChange={(event) =>
                setClosingTime(event.target.value)
              }
              required
            />
          </div>

        </div>

        <button
          type="submit"
          className="oh-button"
          disabled={saving}
        >
          {saving
            ? 'Saving...'
            : 'Save opening hours'}
        </button>

      </form>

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

    </section>
  )
}

export default OpeningHoursForm