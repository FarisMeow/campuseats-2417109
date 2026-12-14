import OrderActions from './OrderActions.jsx'

function OrderHistory({ orders }) {
  return (
    <section>
      <h2 className="section-title">
        Order History
      </h2>

      {orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <div className="history-list">

          {orders.map((order) => (
            <div className="card" key={order.id}>

              <h3>{order.vendorName}</h3>

              <p>Order #{order.id}</p>

              <p>
                Date: {
                  order.createdAt?.toDate
                    ? order.createdAt
                        .toDate()
                        .toLocaleString()
                    : 'Processing...'
                }
              </p>

              <p>Name: {order.studentName}</p>
              <p>Mahallah: {order.mahallah}</p>
              <p>Pickup: {order.pickupTime}</p>

              <p>
                Status: <strong>{order.status}</strong>
              </p>

              <h4>Items Ordered</h4>

              <ul>
                {order.items.map((item) => (
                  <li key={item.itemId}>
                    {item.name} x {item.qty}
                    {' - RM '}
                    {(item.price * item.qty).toFixed(2)}
                  </li>
                ))}
              </ul>

              <h3>
                Total: RM {order.total.toFixed(2)}
              </h3>

              {/* Allow changes only while Received */}
              {order.status === 'Received' && (
                <OrderActions
                  key={`${order.id}-${order.pickupTime}`}
                  order={order}
                />
              )}

            </div>
          ))}

        </div>
      )}
    </section>
  )
}

export default OrderHistory