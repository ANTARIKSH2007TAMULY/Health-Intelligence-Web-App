import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <div className="mx-auto max-w-md glass-card p-8 text-center">
    <h1 className="text-3xl font-bold">404</h1>
    <p className="mt-2 text-slate-300">Page not found.</p>
    <Link to="/" className="mt-4 inline-block rounded-xl bg-cyan-500 px-4 py-2">Return Home</Link>
  </div>
)

export default NotFoundPage
