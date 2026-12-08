function RecentlyViewed({ items }) {
  if (items.length === 0) {
    return null
  }

  return (
    <section className="recently-viewed">
      <h2 className="section-title">
        Recently Viewed
      </h2>

      <div className="recent-grid">
        {items.map((item) => (
          <article
            className="card recent-card"
            key={item.id}
          >
            <div className="thumb">
              {item.name.charAt(0)}
            </div>

            <h3>{item.name}</h3>

            <p className="muted">
              {item.category}
            </p>

            <p className="price">
              RM {item.price.toFixed(2)}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default RecentlyViewed