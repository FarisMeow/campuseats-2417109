import { memo } from 'react'

function MenuItemCard({ item, onAdd }) {

  const isSoldOut = item.soldOut === true

  const isUnavailable =
    isSoldOut || item.available === false

  const hasValidPrice =
    typeof item.price === 'number' &&
    Number.isFinite(item.price)

  return (
    <article className="card menu-card">

      <div className="thumb" aria-hidden="true">
        {item.name?.charAt(0) || '?'}
      </div>

      <p className="tag">{item.category}</p>

      <h3>{item.name}</h3>

      {/* Sold Out Label */}
      {isSoldOut && (
        <span className="sold-out-badge">
          SOLD OUT
        </span>
      )}

      <p className="muted">
        {item.description}
      </p>

      {/* Food Price */}
      <p className="price">
        {hasValidPrice
          ? `RM ${item.price.toFixed(2)}`
          : 'Price unavailable'}
      </p>

      {/* Add to Cart Button */}
      <button
        type="button"
        className="btn"
        disabled={isUnavailable || !hasValidPrice}
        onClick={() => onAdd(item)}
      >
        {isSoldOut
          ? 'Sold Out'
          : isUnavailable || !hasValidPrice
            ? 'Unavailable'
            : 'Add to cart'}
      </button>

    </article>
  )
}

export default memo(MenuItemCard)