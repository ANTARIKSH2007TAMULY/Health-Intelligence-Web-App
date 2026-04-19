const CorrelationInsightsCard = ({ insights }) => (
  <div className="glass-card p-6">
    <h3 className="text-xl font-semibold">Correlation Insights</h3>
    <p className="mt-1 text-xs text-slate-400">Discovered connections between your habits (sleep, stress, hydration) and symptoms.</p>
    <div className="mt-3 space-y-2 text-sm text-slate-200">
      {insights.map((line) => <p key={line}>- {line}</p>)}
    </div>
  </div>
)

export default CorrelationInsightsCard
