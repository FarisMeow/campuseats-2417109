import { useState } from 'react'
import { useSubscription } from '../hooks/useSubscription.js'

import {
  subscribeToMenu,
  addMenuItem,
  setItemAvailable,
  deleteMenuItem
} from '../services/vendors.js'

import { Loading } from './Status.jsx'

const EMPTY = {
  name: '',
  description: '',
  price: '',
  category: '',
  photoUrl: ''
}

function MenuManager({ vendorId }) {

  const {
    data: menu,
    loading,
    error: menuError
  } = useSubscription(
    subscribeToMenu,
    [vendorId],
    []
  )

  const [values, setValues] = useState(EMPTY)
  const [error, setError] = useState('')

  function handleChange(e) {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  async function handleAdd(e) {
    e.preventDefault()

    const price = Number(values.price)

    if (!values.name.trim() || !(price > 0)) {
      setError(
        'Name and a price above 0 are required.'
      )
      return
    }

    setError('')

    try {
      await addMenuItem(vendorId, {
        ...values,
        name: values.name.trim(),
        price
      })

      setValues(EMPTY)

    } catch (err) {
      setError(err.message)
    }
  }

  async function handleAvailability(itemId, available) {
    setError('')

    try {
      await setItemAvailable(
        vendorId,
        itemId,
        available
      )
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleDelete(itemId) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this item?'
    )

    if (!confirmed) return

    setError('')

    try {
      await deleteMenuItem(vendorId, itemId)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <Loading />

  if (menuError) {
    return <p role="alert">{menuError}</p>
  }

  return (
    <section>

      <h2 className="section-title">
        Menu Management
      </h2>

      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}

      <div className="dash-grid">

        <div className="card">

          <h3>Current menu ({menu.length})</h3>

          {menu.length === 0 && (
            <p className="muted">
              No food items yet.
            </p>
          )}

          <ul className="cart-list">

            {menu.map((item) => (
              <li
                key={item.id}
                className="cart-line"
              >

                <p className="cart-name">
                  {item.name}
                </p>

                <p>{item.description}</p>

                <p>
                  RM {Number(item.price).toFixed(2)}
                </p>

                <p>{item.category}</p>

                <label>
                  <input
                    type="checkbox"
                    checked={item.available}
                    onChange={(e) =>
                      handleAvailability(
                        item.id,
                        e.target.checked
                      )
                    }
                  />

                  {' '}Available
                </label>

                <p>
                  {item.available
                    ? 'In stock'
                    : 'Sold out'}
                </p>

                <button
                  type="button"
                  className="link danger"
                  onClick={() =>
                    handleDelete(item.id)
                  }
                >
                  Delete
                </button>

              </li>
            ))}

          </ul>

        </div>

        <form
          className="card form"
          onSubmit={handleAdd}
        >

          <h3>Add a food item</h3>

          <label>Food name</label>

          <input
            name="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Example: Nasi Lemak"
          />

          <label>Description</label>

          <input
            name="description"
            value={values.description}
            onChange={handleChange}
            placeholder="Food description"
          />

          <label>Price (RM)</label>

          <input
            type="number"
            name="price"
            min="0.01"
            step="0.01"
            value={values.price}
            onChange={handleChange}
            placeholder="7.50"
          />

          <label>Category</label>

          <input
            name="category"
            value={values.category}
            onChange={handleChange}
            placeholder="Rice, Noodles, Drinks..."
          />

          <label>Photo link (optional)</label>

          <input
            name="photoUrl"
            value={values.photoUrl}
            onChange={handleChange}
            placeholder="https://..."
          />

          <button
            type="submit"
            className="btn"
          >
            Add item
          </button>

        </form>

      </div>

    </section>
  )
}

export default MenuManager