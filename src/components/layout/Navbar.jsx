import { Link, NavLink } from 'react-router-dom'
import { useContext, useState } from 'react'
import { ThemeContext } from '../../context/ThemeContext'
import useAuth from '../../hooks/useAuth'
import { FiHeart, FiMenu, FiX } from 'react-icons/fi'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/history', label: 'History' },
  { path: '/insights', label: 'Insights' },
  { path: '/reports', label: 'Reports' },
  { path: '/profile', label: 'Profile' },
]

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext)
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/60 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold"><FiHeart />Health Intelligence</Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 text-base md:flex">
          {NAV_ITEMS.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <button onClick={toggleTheme} className="rounded-full bg-white/10 px-3 py-1.5 font-medium transition-colors hover:bg-white/20">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {user && (
            <button onClick={logout} className="rounded-full bg-rose-500/20 px-3 py-1.5 font-medium text-rose-200 transition-colors hover:bg-rose-500/30">
              Logout
            </button>
          )}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-2xl transition-colors hover:bg-white/10 md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile nav panel */}
      {menuOpen && (
        <nav className="flex flex-col gap-2 border-t border-white/10 px-4 pb-4 md:hidden">
          {NAV_ITEMS.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2.5 font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <div className="mt-2 flex gap-2">
            <button onClick={toggleTheme} className="flex-1 rounded-lg bg-white/10 px-3 py-2 font-medium transition-colors hover:bg-white/20">
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
            {user && (
              <button onClick={() => { logout(); setMenuOpen(false); }} className="flex-1 rounded-lg bg-rose-500/20 px-3 py-2 font-medium text-rose-200 transition-colors hover:bg-rose-500/30">
                Logout
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
