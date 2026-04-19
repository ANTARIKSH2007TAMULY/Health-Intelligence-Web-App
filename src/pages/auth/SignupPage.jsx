import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/auth/AuthShell'
import useAuth from '../../hooks/useAuth'

const SignupPage = () => {
  const { signup, user } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true })
  }, [navigate, user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    await signup({ name, email, password })
    navigate('/dashboard')
  }

  return (
    <AuthShell title="Create account">
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full rounded-xl bg-white/10 p-3" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full rounded-xl bg-white/10 p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full rounded-xl bg-white/10 p-3" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full rounded-xl bg-violet-500 p-3 text-white">Sign up</button>
      </form>
      <p className="mt-4 text-sm">Already have an account? <Link to="/login">Login</Link></p>
    </AuthShell>
  )
}

export default SignupPage
