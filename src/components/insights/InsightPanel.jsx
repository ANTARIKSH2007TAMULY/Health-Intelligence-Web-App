const InsightPanel = ({ bundle }) => (
  <div className="glass-card space-y-3 p-6">
    <h2 className="text-xl font-semibold">AI-like Wellness Insights</h2>
    <p className="text-sm text-slate-300">Risk level: {bundle.riskLevel}</p>
    {bundle.insights.map((item) => <p key={item} className="text-sm text-slate-200">- {item}</p>)}
    {bundle.recommendations.map((item) => <p key={item} className="text-sm text-cyan-200">* {item}</p>)}
    <p className="pt-2 text-xs text-slate-400">{bundle.disclaimer}</p>
  </div>
)

export default InsightPanel
