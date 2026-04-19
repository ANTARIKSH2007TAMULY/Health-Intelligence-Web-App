import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import { DISCLAIMER } from '../utils/constants'

const MainLayout = () => (
  <div>
    <Navbar />
    <main className="mx-auto w-full max-w-7xl px-4 py-8">
      <Outlet />
      <p className="mt-8 text-center text-xs text-slate-400">{DISCLAIMER}</p>
    </main>
  </div>
)

export default MainLayout
