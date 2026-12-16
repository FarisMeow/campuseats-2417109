import { NavLink, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function Header({ cartCount = 0 }) {
  const { user, role, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try {
      await logout()
      navigate('/login')
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <header className="campus-header">

      <div className="campus-header-inner">

        <NavLink to="/" className="campus-brand">
          CampusEats
        </NavLink>

        <nav className="campus-nav">

          <NavLink to="/" end>
            Vendors
          </NavLink>

          {user && (
            <>
              <NavLink to="/orders">
                My Orders
              </NavLink>

              <NavLink to="/cart">
                Cart ({cartCount})
              </NavLink>
            </>
          )}

          {/* Student navigation */}

          {role === 'student' && (
            <NavLink to="/become-vendor">
              Sell food
            </NavLink>
          )}

          {/* Vendor navigation */}

          {role === 'vendor' && (
            <>
              <NavLink to="/dashboard">
                Dashboard
              </NavLink>

              <NavLink to="/manage-shop">
                Manage Shop
              </NavLink>
            </>
          )}

          {/* Admin navigation */}

          {role === 'admin' && (
            <NavLink to="/admin">
              Admin
            </NavLink>
          )}

        </nav>

        <div className="campus-auth">

          {user ? (
            <>
              <span className="campus-user">
                Hi, {user.displayName || user.email}
                {' '}({role || 'Loading...'})
              </span>

              <button
                type="button"
                className="campus-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">
                Login
              </NavLink>

              <NavLink to="/register">
                Register
              </NavLink>
            </>
          )}

        </div>

      </div>

    </header>
  )
}

export default Header