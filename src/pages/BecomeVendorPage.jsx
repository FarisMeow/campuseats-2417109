import { useState } from 'react'
import { Link } from 'react-router'

import { useAuth } from '../hooks/useAuth.js'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  applyAsVendor,
  subscribeToMyVendor
} from '../services/vendors.js'

import { Loading } from '../components/Status.jsx'

function BecomeVendorPage() {
  const { user, role } = useAuth()

  const {
    data: myVendor,
    loading,
    error: subscriptionError
  } = useSubscription(
    subscribeToMyVendor,
    [user?.uid]
  )

  const [values, setValues] = useState({
    name: '',
    location: '',
    openHours: ''
  })

  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (Object.values(values).some(
      (v) => v.trim() === ''
    )) {
      setError('Fill in all three fields.')
      return
    }

    setSubmitting(true)
    setError('')

    try {
      await applyAsVendor(user, values)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (subscriptionError) {
    return <p role="alert">{subscriptionError}</p>
  }

  if (myVendor) {
    return myVendor.approved ? (
      <div className="card">
        <h2>Application approved!</h2>
        <p>Your shop has been approved.</p>

        <Link to="/dashboard">
          Go to your dashboard
        </Link>
      </div>
    ) : (
      <div className="card">
        <h2>Application submitted!</h2>
        <p>
          Your application is waiting for an admin.
        </p>
        <p>Shop: {myVendor.name}</p>
        <p>Status: Pending approval</p>
      </div>
    )
  }

  if (role !== 'student') {
    return <p>This application is for students.</p>
  }

  return (
    <form
      className="card form"
      onSubmit={handleSubmit}
    >
      <h2>Open a shop on CampusEats</h2>

      <label htmlFor="name">
        Shop name
      </label>

      <input
        id="name"
        name="name"
        value={values.name}
        onChange={handleChange}
        placeholder="Enter your shop name"
      />

      <label htmlFor="location">
        Location
      </label>

      <input
        id="location"
        name="location"
        value={values.location}
        onChange={handleChange}
        placeholder="Enter your shop location"
      />

      <label htmlFor="openHours">
        Opening hours
      </label>

      <input
        id="openHours"
        name="openHours"
        value={values.openHours}
        onChange={handleChange}
        placeholder="Example: 8:00 am - 10:00 pm"
      />

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn"
        disabled={submitting}
      >
        {submitting ? 'Submitting...' : 'Apply'}
      </button>

    </form>
  )
}

export default BecomeVendorPage