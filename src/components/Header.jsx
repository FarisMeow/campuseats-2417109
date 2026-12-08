import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase.js'

function Header({ cartCount }) {
  const { user, loading } = useAuth()
  const navigate = useNavigate()

 async function handleLogout() {
  try {
    const uid = user?.uid

    await signOut(auth)

    if (uid) {
      localStorage.removeItem(`ce-recent-${uid}`)
    }

    navigate('/')
  } catch (error) {
    alert(error.message)
  }
}

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav">
        <button
          type="button"
          className="link"
          onClick={() => navigate('/')}
        >
          Vendors
        </button>

        <button
          type="button"
          className="link cart"
          onClick={() => navigate('/cart')}
        >
          Cart <span className="badge">{cartCount}</span>
        </button>

        <button
          type="button"
          className="link"
          onClick={() => navigate('/orders')}
        >
          Order History
        </button>

        {!loading && (
          user ? (
            <>
              <span>
                Hi, {user.displayName || user.email}
              </span>

              <button
                className="btn"
                onClick={handleLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <button
              className="btn"
              onClick={() => navigate('/login')}
            >
              Log in
            </button>
          )
        )}
      </nav>
    </header>
  )
}

export default Header