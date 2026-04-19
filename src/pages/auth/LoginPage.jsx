import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/auth/AuthShell'
import useAuth from '../../hooks/useAuth'

const LoginPage = () => {
  const { login, googleLogin, user } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true })
  }, [navigate, user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(email, password)
    navigate('/dashboard')
  }

  return (
    <AuthShell title="Login">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full rounded-xl bg-white/10 p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded-xl bg-white/10 p-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full rounded-xl bg-cyan-500 p-3 text-white">Login</button>
      </form>
      <button
        type="button"
        onClick={async () => {
          await googleLogin()
          navigate('/dashboard', { replace: true })
        }}
        className="mt-3 w-full rounded-xl bg-white/10 p-3 text-white"
      >
        Continue with Google
      </button>
      <div className="mt-4 text-sm">
        <Link to="/forgot-password">Forgot password?</Link> | <Link to="/signup">Create account</Link>
      </div>
    </AuthShell>
  )
}

export default LoginPage
