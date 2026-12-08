import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'

function LoginPage({ onSuccess, onShowRegister }) {
  const { login, loginWithGoogle } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)

    try {
      await login(email, password)
      onSuccess()
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  async function handleGoogle() {
    setError('')
    setBusy(true)

    try {
      await loginWithGoogle()
      onSuccess()
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card auth-card">
      <h2>Log in</h2>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
        />

        {error && <p className="error">{error}</p>}

        <button
          className="btn"
          type="submit"
          disabled={busy}
        >
          {busy ? 'Logging in...' : 'Log in'}
        </button>

        <button
          className="btn"
          type="button"
          onClick={handleGoogle}
          disabled={busy}
        >
          Sign in with Google
        </button>

        <p>
          No account?{' '}
          <button
            type="button"
            onClick={onShowRegister}
          >
            Register
          </button>
        </p>
      </form>
    </section>
  )
}

export default LoginPage