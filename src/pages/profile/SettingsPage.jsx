import { useContext, useMemo } from 'react'
import { HealthContext } from '../../context/HealthContext'
import { getAnalyticsSnapshot } from '../../services/analyticsService'
import { HabitBarChart, SeverityLineChart } from '../../components/charts/HealthCharts'

const SettingsPage = () => {
  const { logs } = useContext(HealthContext)
  const analytics = useMemo(() => getAnalyticsSnapshot(logs), [logs])
  const chartData = analytics.weekly.map((item) => ({
    label: new Date(item.date).toLocaleDateString(),
    severity: item.severity,
    sleepHours: 7,
    waterIntake: 2,
  }))

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Analytics Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass-card p-4">Most common symptom: {analytics.mostCommonSymptom}</div>
        <div className="glass-card p-4">Average severity: {analytics.averageSeverity.toFixed(1)}</div>
        <div className="glass-card p-4">Sleep correlation score: {analytics.sleepCorrelationScore.toFixed(1)}</div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <SeverityLineChart data={chartData} />
        <HabitBarChart data={chartData} />
      </div>
    </div>
  )
}

export default SettingsPage
