import { useState } from 'react'

import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToPendingVendors,
  approveVendor
} from '../services/vendors.js'

import { Loading } from '../components/Status.jsx'

function AdminPage() {
  const {
    data: pending,
    loading,
    error
  } = useSubscription(
    subscribeToPendingVendors,
    [],
    []
  )

  const [message, setMessage] = useState('')
  const [approvingId, setApprovingId] = useState(null)

  async function handleApprove(vendor) {
    setApprovingId(vendor.id)

    try {
      await approveVendor(vendor)

      setMessage(
        `${vendor.name} approved successfully.`
      )

    } catch (err) {
      setMessage(
        `Could not approve: ${err.message}`
      )
    } finally {
      setApprovingId(null)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  return (
    <section>

      <h2 className="section-title">
        Admin Dashboard
      </h2>

      <div className="card">
        <h3>Pending applications</h3>
        <h2>{pending.length}</h2>
      </div>

      <h2 className="section-title">
        Shop applications
      </h2>

      {message && (
        <p role="status">{message}</p>
      )}

      {pending.length === 0 && (
        <p className="muted">
          No applications waiting.
        </p>
      )}

      <ul className="order-list">

        {pending.map((vendor) => (
          <li key={vendor.id} className="card">

            <h3>{vendor.name}</h3>

            <p>Location: {vendor.location}</p>

            <p>
              Opening hours: {vendor.openHours}
            </p>

            <p>Status: Pending approval</p>

            <button
              className="btn btn-small"
              disabled={approvingId !== null}
              onClick={() => handleApprove(vendor)}
            >
              {approvingId === vendor.id
                ? 'Approving...'
                : 'Approve'}
            </button>

          </li>
        ))}

      </ul>

    </section>
  )
}

export default AdminPage