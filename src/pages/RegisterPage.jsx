import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { authErrorMessage } from '../authErrors.js'

function RegisterPage({ onSuccess, onShowLogin }) {
  const { register } = useAuth()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (name.trim().length < 3) {
      setError('Enter your name (at least 3 characters).')
      return
    }

    setBusy(true)

    try {
      await register(name.trim(), email, password)
      onSuccess()
    } catch (err) {
      setError(authErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="card auth-card">
      <h2>Create an account</h2>

      <form onSubmit={handleSubmit}>
        <label>Full name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          required
        />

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
          placeholder="At least 6 characters"
          required
        />

        {error && <p className="error">{error}</p>}

        <button
          className="btn"
          type="submit"
          disabled={busy}
        >
          {busy ? 'Creating...' : 'Register'}
        </button>

        <p>
          Already registered?{' '}
          <button
            type="button"
            onClick={onShowLogin}
          >
            Log in
          </button>
        </p>
      </form>
    </section>
  )
}

export default RegisterPage