import OpeningHoursForm from './OpeningHoursForm.jsx'
import SoldOutManager from './SoldOutManager.jsx'

import {
  useOpeningHours
} from './useOpeningHours.js'

import './openingHours.css'

function OpeningHoursPage({ vendorId }) {
  const {
    vendor,
    menu,
    loading,
    error
  } = useOpeningHours(vendorId)

  if (!vendorId) {
    return (
      <p className="oh-error">
        No shop has been assigned to your account.
      </p>
    )
  }

  if (loading) {
    return <p>Loading your shop...</p>
  }

  if (error) {
    return (
      <p className="oh-error">
        Could not load shop: {error}
      </p>
    )
  }

  if (!vendor) {
    return <p>Shop not found.</p>
  }

  const soldOutCount = menu.filter(
    (item) => item.soldOut === true
  ).length

  const availableCount = menu.filter(
    (item) =>
      item.soldOut !== true &&
      item.available !== false
  ).length

  return (
    <div className="oh-page">

      <div className="oh-header">
        <h1>Manage Your Shop</h1>

        <h2>{vendor.name}</h2>

        <p>{vendor.location}</p>
      </div>

      <div className="oh-summary">

        <div className="oh-summary-card">
          <span>Total Menu Items</span>
          <strong>{menu.length}</strong>
        </div>

        <div className="oh-summary-card">
          <span>Available</span>
          <strong>{availableCount}</strong>
        </div>

        <div className="oh-summary-card">
          <span>Sold Out</span>
          <strong>{soldOutCount}</strong>
        </div>

      </div>

      <OpeningHoursForm
        key={vendor.id}
        vendor={vendor}
      />

      <SoldOutManager
        key={vendor.id}
        vendorId={vendor.id}
        menu={menu}
      />

    </div>
  )
}

export default OpeningHoursPage