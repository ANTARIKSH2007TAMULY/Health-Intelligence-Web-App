import { Link } from 'react-router-dom'
import { motion as Motion } from 'framer-motion'

const HomePage = () => (
  <section className="grid gap-6 lg:grid-cols-2">
    <Motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
      <h1 className="text-4xl font-bold">AI-Powered Personal Health Intelligence Platform</h1>
      <p className="mt-4 text-slate-300">
        Track symptoms, monitor wellness habits, and generate safe decision-support insights built for proactive health awareness.
      </p>
      <div className="mt-6 flex gap-3">
        <Link to="/signup" className="rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-5 py-2 font-medium">Get Started</Link>
        <Link to="/login" className="rounded-xl bg-white/10 px-5 py-2">Sign In</Link>
      </div>
    </Motion.div>
    <div className="glass-card p-8">
      <h2 className="text-xl font-semibold">Platform Highlights</h2>
      <ul className="mt-4 space-y-2 text-sm text-slate-200">
        <li>- Symptom and wellness logging with timeline analysis</li>
        <li>- Pattern detection for recurring signals</li>
        <li>- Health score and preventive alerts</li>
        <li>- Insight summaries and PDF report exports</li>
      </ul>
    </div>
  </section>
)

export default HomePage
