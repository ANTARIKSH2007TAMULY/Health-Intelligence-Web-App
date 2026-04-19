import { useState } from 'react'
import AuthShell from '../../components/auth/AuthShell'
import useAuth from '../../hooks/useAuth'

const ForgotPasswordPage = () => {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')

  return (
    <AuthShell title="Forgot password">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          resetPassword(email)
        }}
        className="space-y-3"
      >
        <input className="w-full rounded-xl bg-white/10 p-3" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="w-full rounded-xl bg-teal-500 p-3">Send reset link</button>
      </form>
    </AuthShell>
  )
}

export default ForgotPasswordPage
