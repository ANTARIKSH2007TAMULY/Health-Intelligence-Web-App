const placeholders = [
  'Reminders',
  'Medication Tracker',
  'Family Profiles',
  'Wearable Integration',
  'Anomaly Detection',
]

const FutureProductCards = () => (
  <div className="glass-card p-6">
    <h3 className="text-xl font-semibold">Future Product Features</h3>
    <p className="mt-1 text-xs text-slate-400">Upcoming capabilities planned for Health Intelligence.</p>
    <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-5">
      {placeholders.map((item) => (
        <div key={item} className="rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
          {item}
        </div>
      ))}
    </div>
  </div>
)

export default FutureProductCards
