const futureFeatures = [
  'AI Chat Assistant',
  'Multi-language Support',
  'Export to Doctor Report',
  'Reminder Notifications',
  'Daily Check-in Bot',
  'Habit Tracker',
  'Family Member Profiles',
  'Anomaly Detection',
  'Mood Analytics',
  'Predictive Insights',
]

const FutureFeaturesPage = () => (
  <div className="grid gap-4 md:grid-cols-2">
    {futureFeatures.map((feature) => (
      <div key={feature} className="glass-card p-5">
        <h3 className="font-semibold">{feature}</h3>
        <p className="mt-2 text-sm text-slate-300">Placeholder module route and service are prepared for future scale-up.</p>
      </div>
    ))}
  </div>
)

export default FutureFeaturesPage
