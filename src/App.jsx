import {
  useEffect,
  useState,
  useCallback,
  useMemo,
  lazy,
  Suspense
} from 'react'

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
import { useAuth } from './hooks/useAuth.js'

import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

import './App.css'

import RecentlyViewed from './components/RecentlyViewed.jsx'
import { useRecentlyViewed } from './hooks/useRecentlyViewed.js'
import { useVendors } from './hooks/useVendors.js'
import { useVendor } from './hooks/useVendor.js'
import { placeOrders } from './services/orders.js'
import { useOrders } from './hooks/useOrders.js'
import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import RoleRoute from './components/RoleRoute.jsx'

// Opening Hours and Sold Out Feature
import OpeningHoursPage from './features/opening-hours/OpeningHoursPage.jsx'

// Week 8 - Lazy loading
const SeedPage = lazy(
  () => import('./pages/SeedPage.jsx')
)

const AdminPage = lazy(
  () => import('./pages/AdminPage.jsx')
)

const DashboardPage = lazy(
  () => import('./pages/DashboardPage.jsx')
)

function App() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // Recently viewed items
  const {
    recentItems,
    recentError,
    addRecentlyViewed
  } = useRecentlyViewed(user?.uid)

  // Retrieve vendors from Firestore
  const {
    vendors,
    loading,
    error,
    reload
  } = useVendors()

  const [selectedVendorId, setSelectedVendorId] =
    useState(null)

  const [cart, setCart] = useState([])
  const [lastOrder, setLastOrder] = useState(null)
  const [placingOrder, setPlacingOrder] = useState(false)

  // Retrieve order history from Firestore
  const {
    orders: myOrders,
    loading: ordersLoading,
    error: ordersError
  } = useOrders(user?.uid)

  // Automatically select a valid vendor
  useEffect(() => {
    setSelectedVendorId((current) =>
      vendors.some((v) => v.id === current)
        ? current
        : vendors[0]?.id ?? null
    )
  }, [vendors])

  // Retrieve selected vendor and menu
  const {
    vendor: selectedVendor,
    menu,
    loading: menuLoading,
    error: menuError
  } = useVendor(selectedVendorId)

  // Optimize menu items
  const menuItems = useMemo(() => {
    return menu.map((item) => ({
      ...item,
      vendorId: selectedVendorId,
      vendorName: selectedVendor?.name,
      vendorOwnerUid: selectedVendor?.ownerUid ?? null
    }))
  }, [
    menu,
    selectedVendorId,
    selectedVendor?.name,
    selectedVendor?.ownerUid
  ])

  // Add item to cart
  const handleAddToCart = useCallback((item) => {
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
  }, [setCart])

  // Change item quantity
  const handleChangeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId
              ? { ...line, qty: line.qty + delta }
              : line
          )
          .filter((line) => line.qty > 0)
      )
    },
    [setCart]
  )

  // Remove item
  const handleRemove = useCallback((itemId) => {
    setCart((prev) =>
      prev.filter(
        (line) => line.item.id !== itemId
      )
    )
  }, [setCart])

  // Clear shopping cart
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  // Calculate cart quantity
  const cartCount = useMemo(() => {
    return cart.reduce(
      (sum, line) => sum + line.qty,
      0
    )
  }, [cart])

  // Place order in Firestore
  async function handlePlaceOrder(details) {
    if (!user) {
      navigate('/login')
      return
    }

    if (cart.length === 0 || placingOrder) return

    if (
      cart.some(
        (line) =>
          !line.item.vendorId ||
          !line.item.vendorName
      )
    ) {
      alert('Vendor information is missing.')
      return
    }

    setPlacingOrder(true)

    try {
      const total = cart.reduce(
        (sum, line) =>
          sum + line.item.price * line.qty,
        0
      )

      // Save orders to Firestore
      await placeOrders(user, cart, details)

      // Save confirmation information
      setLastOrder({
        ...details,
        studentUid: user.uid,
        total
      })

      // Clear shopping cart
      clearCart()

      // Navigate to confirmation page
      navigate('/done')

    } catch (err) {
      console.error(err)

      alert(
        'Failed to place order: ' + err.message
      )
    } finally {
      setPlacingOrder(false)
    }
  }

  // Vendor and menu page
  let menuContent

  if (loading) {
    menuContent = <Loading />

  } else if (error) {
    menuContent = (
      <ErrorMessage
        message={error}
        onRetry={reload}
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

        {menuError ? (
          <p role="alert">{menuError}</p>

        ) : menuLoading ? (
          <Loading />

        ) : selectedVendor && (
          <section>
            <h2 className="section-title">
              Menu: {selectedVendor.name}
            </h2>

            <MenuList
              items={menuItems}
              onAdd={handleAddToCart}
              onView={addRecentlyViewed}
            />
          </section>
        )}

        {user && (
          <>
            {recentError && (
              <p className="field-error" role="alert">
                {recentError}
              </p>
            )}

            <RecentlyViewed items={recentItems} />
          </>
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

        <Suspense fallback={<Loading />}>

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

            {/* Development seed page */}

            {import.meta.env.DEV && (
              <Route
                element={<RoleRoute roles={['admin']} />}
              >
                <Route
                  path="/seed"
                  element={<SeedPage />}
                />
              </Route>
            )}

            {/* Protected pages */}

            <Route element={<ProtectedRoute />}>

              <Route
                path="/become-vendor"
                element={<BecomeVendorPage />}
              />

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
                  ordersLoading ? (
                    <Loading />
                  ) : ordersError ? (
                    <p role="alert">
                      {ordersError}
                    </p>
                  ) : (
                    <OrderHistory orders={myOrders} />
                  )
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

            {/* Vendor-only pages */}

            <Route
              element={<RoleRoute roles={['vendor']} />}
            >

              <Route
                path="/dashboard"
                element={<DashboardPage />}
              />

              {/* Opening Hours and Sold Out Feature */}

              <Route
                path="/manage-shop"
                element={
                  <OpeningHoursPage
                    vendorId="2417109-test-shop"
                  />
                }
              />

            </Route>

            {/* Admin-only pages */}

            <Route
              element={<RoleRoute roles={['admin']} />}
            >
              <Route
                path="/admin"
                element={<AdminPage />}
              />
            </Route>

            {/* Unknown pages */}

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </Suspense>

      </main>

      <Footer />

    </>
  )
}

export default App