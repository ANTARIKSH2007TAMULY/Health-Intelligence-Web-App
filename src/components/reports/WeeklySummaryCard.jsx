const WeeklySummaryCard = ({ summary }) => (
  <div className="glass-card p-6">
    <h3 className="text-xl font-semibold">Weekly Summary</h3>
    <p className="mt-1 text-xs text-slate-400">Aggregated health metrics and trend summaries from the past 7 days.</p>
    <div className="mt-3 grid gap-3 text-sm md:grid-cols-2">
      <p>Weekly avg health score: <strong>{summary.weeklyAverageHealthScore}</strong></p>
      <p>Recurring symptom count: <strong>{summary.recurringSymptomCount}</strong></p>
      <p>Average sleep: <strong>{summary.averageSleep.toFixed(1)} hrs</strong></p>
      <p>Hydration average: <strong>{summary.hydrationAverage.toFixed(1)} L</strong></p>
      <p>Stress average: <strong>{summary.stressAverage.toFixed(1)}</strong></p>
      <p>Weekly logs: <strong>{summary.weeklyLogCount}</strong></p>
    </div>
    <div className="mt-4 space-y-1 text-sm text-slate-300">
      {summary.trendSummary.map((line) => <p key={line}>- {line}</p>)}
    </div>
  </div>
)

export default WeeklySummaryCard
