
import { useEffect, useState } from 'react'
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation
} from 'react-router'

import Header from './components/Header.jsx'
import VendorCard from './components/VendorCard.jsx'
import MenuList from './components/MenuList.jsx'
import CartPage from './components/CartPage.jsx'
import Footer from './components/Footer.jsx'
import OrderHistory from './components/OrderHistory.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { Loading, ErrorMessage } from './components/Status.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useAuth } from './hooks/useAuth.js'

import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

import './App.css'
import RecentlyViewed from './components/RecentlyViewed.jsx'
import { useRecentlyViewed } from './hooks/useRecentlyViewed.js'

function App() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const {
  recentItems,
  addRecentlyViewed
} = useRecentlyViewed(user?.uid)

  // Application data
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const [selectedVendorId, setSelectedVendorId] =
    useState(null)

  const [cart, setCart] = useState([])
  const [lastOrder, setLastOrder] = useState(null)

  // Order history
  const [orders, setOrders] = useLocalStorage(
    'campuseats-orders',
    []
  )

  // Fetch vendors
  useEffect(() => {
    const controller = new AbortController()

    setLoading(true)
    setError(null)

    fetch('/api/vendors.json', {
      signal: controller.signal
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }

        return res.json()
      })
      .then((data) => {
        if (controller.signal.aborted) return

        setVendors(data)

        setSelectedVendorId((current) =>
          data.some((v) => v.id === current)
            ? current
            : data[0]?.id ?? null
        )
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [reloadKey])

  // Find selected vendor
  const selectedVendor = vendors.find(
    (v) => v.id === selectedVendorId
  )

  // Add item to cart
  function handleAddToCart(item) {
    setCart((prev) => {
      const existing = prev.find(
        (line) => line.item.id === item.id
      )

      if (existing) {
        return prev.map((line) =>
          line.item.id === item.id
            ? { ...line, qty: line.qty + 1 }
            : line
        )
      }

      return [...prev, { item, qty: 1 }]
    })
  }

  // Change item quantity
  function handleChangeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId
            ? { ...line, qty: line.qty + delta }
            : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  // Remove item
  function handleRemove(itemId) {
    setCart((prev) =>
      prev.filter((line) => line.item.id !== itemId)
    )
  }

  // Calculate cart quantity
  const cartCount = cart.reduce(
    (sum, line) => sum + line.qty,
    0
  )

  // Place order
  function handlePlaceOrder(details) {
    if (!user) {
      navigate('/login')
      return
    }

    const total = cart.reduce(
      (sum, line) =>
        sum + line.item.price * line.qty,
      0
    )

    const order = {
      id: `ord-${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...details,
      studentUid: user.uid,
      lines: cart.map((line) => ({
        ...line,
        item: { ...line.item }
      })),
      total
    }

    setOrders((prev) => [order, ...prev])
    setLastOrder(order)
    setCart([])

    navigate('/done')
  }

  // Show only current student's orders
  const myOrders = orders.filter(
    (order) => order.studentUid === user?.uid
  )

  // Vendor and menu page
  let menuContent

  if (loading) {
    menuContent = <Loading />

  } else if (error) {
    menuContent = (
      <ErrorMessage
        message={error}
        onRetry={() => {
          setLoading(true)
          setError(null)
          setReloadKey((k) => k + 1)
        }}
      />
    )

  } else {
    menuContent = (
      <>
        <section>
          <h2 className="section-title">
            Choose a vendor
          </h2>

          <div className="vendor-grid">
            {vendors.map((vendor) => (
              <VendorCard
                key={vendor.id}
                vendor={vendor}
                isSelected={
                  vendor.id === selectedVendorId
                }
                onSelect={setSelectedVendorId}
              />
            ))}
          </div>
        </section>

        {selectedVendor && (
          <section>
            <h2 className="section-title">
              Menu: {selectedVendor.name}
            </h2>

            <MenuList
              items={selectedVendor.menu}
              onAdd={handleAddToCart}
              onView={addRecentlyViewed}
            />
          </section>
        )}
         {user && (
          <RecentlyViewed items={recentItems} />
        )}
      </>
    )
  }

  // Redirect after successful login
  function handleAuthSuccess() {
    navigate(location.state?.from || '/', {
      replace: true
    })
  }

  return (
    <>
      <Header cartCount={cartCount} />

      <main className="container">
        <Routes>

          {/* Public pages */}

          <Route
            path="/"
            element={menuContent}
          />

          <Route
            path="/login"
            element={
              <LoginPage
                onSuccess={handleAuthSuccess}
                onShowRegister={() =>
                  navigate('/register', {
                    state: location.state
                  })
                }
              />
            }
          />

          <Route
            path="/register"
            element={
              <RegisterPage
                onSuccess={handleAuthSuccess}
                onShowLogin={() =>
                  navigate('/login', {
                    state: location.state
                  })
                }
              />
            }
          />

          {/* Protected pages */}

          <Route element={<ProtectedRoute />}>

            <Route
              path="/cart"
              element={
                <CartPage
                  cart={cart}
                  onChangeQty={handleChangeQty}
                  onRemove={handleRemove}
                  onPlaceOrder={handlePlaceOrder}
                />
              }
            />

            <Route
              path="/orders"
              element={
                <OrderHistory orders={myOrders} />
              }
            />

            <Route
              path="/done"
              element={
                lastOrder &&
                lastOrder.studentUid === user?.uid ? (
                  <section className="card">
                    <h2>Order placed!</h2>

                    <p>
                      Thank you, {lastOrder.name}.
                    </p>

                    <p>
                      Pickup time: {lastOrder.pickupTime}
                    </p>

                    <p>
                      Mahallah: {lastOrder.mahallah}
                    </p>

                    <p>
                      Total: RM {lastOrder.total.toFixed(2)}
                    </p>

                    <button
                      className="btn"
                      onClick={() => navigate('/')}
                    >
                      Back to menus
                    </button>
                  </section>
                ) : (
                  <Navigate to="/orders" replace />
                )
              }
            />

          </Route>

          {/* Unknown pages */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
