import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../config/api'

type AuthMode = 'login' | 'register'

const AuthCard = () => {
  const [mode, setMode] = useState<AuthMode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async () => {
    setLoading(true)
    setMessage('')
    try {
      const res = await fetch(`${API_URL}/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          mode === 'login'
            ? { email, password }
            : { name, email, password }
        ),
      })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.message || 'Request failed')
      }
      localStorage.setItem('token', data.token)
      navigate('/')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Request failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass-card rounded-[28px] p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#7a5137]">Access</p>
          <h3 className="mt-2 text-2xl font-semibold text-[#1f1d1b]">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h3>
        </div>
        <button
          className="rounded-full border border-[#d9c4ae] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a5137]"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
        >
          {mode === 'login' ? 'Register' : 'Login'}
        </button>
      </div>
      <div className="mt-5 grid gap-3">
        {mode === 'register' && (
          <input
            className="w-full rounded-xl border border-[#e7d7c5] bg-white px-4 py-3 text-sm text-[#1f1d1b]"
            placeholder="Full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}
        <input
          className="w-full rounded-xl border border-[#e7d7c5] bg-white px-4 py-3 text-sm text-[#1f1d1b]"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          className="w-full rounded-xl border border-[#e7d7c5] bg-white px-4 py-3 text-sm text-[#1f1d1b]"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button
          className="mt-2 rounded-xl bg-[#1f1d1b] px-4 py-3 text-sm font-semibold text-[#f7f1e8]"
          onClick={submit}
          disabled={loading}
        >
          {loading ? 'Working...' : mode === 'login' ? 'Login' : 'Create account'}
        </button>
        {message && <p className="text-sm text-[#7a5137]">{message}</p>}
      </div>
    </div>
  )
}

export default AuthCard
