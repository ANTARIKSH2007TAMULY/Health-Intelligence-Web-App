import { Outlet } from 'react-router-dom'

const DashboardLayout = () => (
  <section className="space-y-6">
    <Outlet />
  </section>
)

export default DashboardLayout
