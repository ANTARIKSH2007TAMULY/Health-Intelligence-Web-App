import { FaClock, FaHeartbeat, FaUsers, FaRocket } from 'react-icons/fa'

const features = [
  {
    title: 'Reminders',
    description: 'AI-powered reminders for hydration, sleep, and activity with smart adaptive timing.',
    icon: <FaClock className="w-5 h-5 text-cyan-400" />
  },
  {
    title: 'Medication Tracker',
    description: 'Track medication intake, schedule alerts, and receive missed dose notifications.',
    icon: <FaHeartbeat className="w-5 h-5 text-emerald-400" />
  },
  {
    title: 'Family Profiles',
    description: 'Multiple user profiles per account with independent health tracking logic.',
    icon: <FaUsers className="w-5 h-5 text-violet-400" />
  },
  {
    title: 'Anomaly Detection',
    description: 'AI-based alerts system for abnormal patterns (e.g., sudden sleep drop).',
    icon: <FaRocket className="w-5 h-5 text-rose-400" />
  }
]

const FutureProductFeatures = () => {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold text-white">Future Product Roadmap</h2>
        <span className="text-[10px] uppercase font-bold tracking-wider rounded-full bg-violet-500/20 text-violet-300 px-2 py-0.5 border border-violet-500/30">Upcoming</span>
      </div>
      <p className="mt-0.5 mb-4 text-xs text-slate-400">Discover what's planned next for the Health Intelligence platform.</p>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feat) => (
          <div key={feat.title} className="relative rounded-xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition-colors duration-200">
            <div className="absolute top-4 right-4 group">
               <span className="text-[10px] uppercase font-bold tracking-wider rounded border border-white/20 bg-white/5 px-1.5 py-0.5 text-slate-400">Planned</span>
            </div>
            <div className="flex flex-col gap-2 h-full">
              <div className="rounded-lg bg-black/20 p-2 w-max border border-white/5">
                {feat.icon}
              </div>
              <h3 className="mt-1 font-medium text-sm text-slate-100">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[90%]">{feat.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FutureProductFeatures
