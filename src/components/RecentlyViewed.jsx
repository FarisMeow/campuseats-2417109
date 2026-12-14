function RecentlyViewed({ items }) {
  if (!items || items.length === 0) {
    return null
  }

  return (
    <section className="recently-viewed">

      <h2 className="section-title">
        Recently Viewed
      </h2>

      <p className="muted">
        Your last 5 viewed food items.
      </p>

      <div className="recent-grid">

        {items.map((item) => (
          <article
            className="recent-card"
            key={`${item.vendorId}-${item.id}`}
          >

            <span className="recent-category">
              {item.category || 'Food'}
            </span>

            <h3>{item.name}</h3>

            <p className="muted">
              {item.vendorName}
            </p>

            <p>
              {item.description}
            </p>

            <strong className="recent-price">
              RM {Number(item.price).toFixed(2)}
            </strong>

          </article>
        ))}

      </div>

    </section>
  )
}

export default RecentlyViewed