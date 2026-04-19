import { useContext, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HealthContext } from '../../context/HealthContext'
import useHealthScore from '../../hooks/useHealthScore'
import usePatternDetection from '../../hooks/usePatternDetection'
import MetricCard from '../../components/dashboard/MetricCard'
import { HabitBarChart, SeverityLineChart, SymptomPieChart } from '../../components/charts/HealthCharts'
import AlertList from '../../components/alerts/AlertList'
import DailyCheckInWizard from '../../components/checkin/DailyCheckInWizard'
import WeeklySummaryCard from '../../components/reports/WeeklySummaryCard'
import { buildWeeklySummary } from '../../services/weeklyReportService'
import { getCorrelationInsights } from '../../utils/correlationEngine'
import CorrelationInsightsCard from '../../components/dashboard/CorrelationInsightsCard'
import StreakCard from '../../components/dashboard/StreakCard'
import HealthHeatmap from '../../components/dashboard/HealthHeatmap'
import HealthCoachChat from '../../components/chat/HealthCoachChat'
import DoctorExportCard from '../../components/reports/DoctorExportCard'
import FutureProductFeatures from '../../components/roadmap/FutureProductFeatures'
import AIHealthTrendsPanel from '../../components/health/AIHealthTrendsPanel'
import AIInsightWidget from '../../components/health/AIInsightWidget'
import OnboardingModal from '../../components/common/OnboardingModal'
import useAuth from '../../hooks/useAuth'

const DashboardPage = () => {
  const { user } = useAuth()
  const { logs, loading } = useContext(HealthContext)
  const [checkinOpen, setCheckinOpen] = useState(false)
  const health = useHealthScore(logs, {})
  const patterns = usePatternDetection(logs)
  const weeklySummary = useMemo(() => buildWeeklySummary(logs), [logs])
  const correlationInsights = useMemo(() => getCorrelationInsights(logs), [logs])

  const lineData = useMemo(
    () => logs.slice(0, 7).reverse().map((log) => ({ label: new Date(log.timestamp).toLocaleDateString(), severity: log.severity, sleepHours: log.sleepHours, waterIntake: log.waterIntake })),
    [logs],
  )

  const pieData = patterns.repeatedSymptoms.map((item) => ({ name: item.symptom, value: item.count }))
  const alerts = [
    patterns.increasingSeverity && { type: 'Severity Trend', message: 'Pattern suggests an upward severity trend; consider consulting a professional.' },
    patterns.sleepCorrelation && { type: 'Sleep Correlation', message: patterns.sleepCorrelation },
    patterns.stressCorrelation && { type: 'Stress Correlation', message: patterns.stressCorrelation },
  ].filter(Boolean)

  return (
    <div className="space-y-6 overflow-hidden px-1 sm:px-0">
      <AIInsightWidget />
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard title="Health Score" value={`${health.score}/100`} subtitle={`Zone: ${health.zone}`} description="Overall wellness score based on recent symptoms, hydration, sleep, and stress." />
        <MetricCard title="Weekly Trend" value={`${lineData.length} logs`} description="Shows changes in symptom severity and wellness factors over time." />
        <MetricCard title="Recurring Symptoms" value={patterns.repeatedSymptoms.length} description="Counts symptoms repeated multiple times in recent logs." />
        <MetricCard title="Streak Tracker" value={`${Math.min(logs.length, 14)} days`} description="Consecutive days of health logging activity." />
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card p-5">
          <p className="text-sm text-slate-300">Quick Actions</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link to="/add-log" className="rounded-lg bg-cyan-500 px-3 py-1.5 text-sm text-white">Add Log</Link>
            <Link to="/history" className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white">History</Link>
            <Link to="/reports" className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white">Reports</Link>
          </div>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm text-slate-300">Hydration Tracker</p>
          <p className="mt-0.5 text-xs text-slate-400">Displays your most recently logged daily water intake.</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{(lineData[0]?.waterIntake ?? 0).toFixed(1)} L</h3>
          <p className="mt-1 text-xs text-slate-400">Latest recorded intake</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm text-slate-300">Sleep Tracker</p>
          <p className="mt-0.5 text-xs text-slate-400">Displays your most recently logged sleep duration.</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{(lineData[0]?.sleepHours ?? 0).toFixed(1)} hrs</h3>
          <p className="mt-1 text-xs text-slate-400">Latest recorded sleep</p>
        </div>
        <div className="glass-card p-5">
          <p className="text-sm text-slate-300">Upcoming Report Reminder</p>
          <h3 className="mt-2 text-lg font-semibold text-white">Weekly report due in 2 days</h3>
          <p className="mt-1 text-xs text-slate-400">Keep logging to improve trend quality</p>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <SeverityLineChart data={lineData} />
        <HabitBarChart data={lineData} />
        <SymptomPieChart data={pieData} />
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white">Weekly Insight Summary</h2>
          <p className="mt-0.5 text-xs text-slate-400">Key trends and patterns from your past 7 days of health data.</p>
          {weeklySummary.trendSummary.slice(0, 2).map((line) => (
            <p key={line} className="mt-2 text-sm text-slate-300">- {line}</p>
          ))}
        </div>
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white">Smart Alert Card</h2>
          <p className="mt-0.5 text-xs text-slate-400">Important alerts based on detected health patterns and correlations.</p>
          {(alerts[0] ? [alerts[0]] : [{ type: 'No critical alert', message: 'Continue consistent logging for stronger trend detection.' }]).map((alert) => (
            <p key={alert.type} className="mt-2 text-sm text-slate-300">
              <span className="font-medium text-white">{alert.type}:</span> {alert.message}
            </p>
          ))}
        </div>
      </div>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-white">Daily Overview</h2>
          <p className="mt-0.5 text-xs text-slate-400">Track symptom severity, hydration status, and stress shifts in one place.</p>
          <Link to="/add-log" className="mt-4 inline-block rounded-xl bg-cyan-500 px-4 py-2 text-white">Quick Add Log</Link>
        </div>
        <div>
          <h2 className="mb-3 text-lg font-semibold text-white">Recent Alerts</h2>
          <AlertList alerts={alerts.length ? alerts : [{ type: 'No critical alerts', message: 'Your recent trend appears stable.' }]} />
        </div>
      </div>
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-white">Recent Activity Feed</h2>
        <p className="mt-0.5 text-xs text-slate-400">A timeline of your latest symptom logs and health entries.</p>
        {loading ? (
          <p className="mt-2 text-sm text-slate-300">Refreshing activity...</p>
        ) : logs.length ? (
          logs.slice(0, 5).map((log) => (
            <p key={log.id} className="mt-2 text-sm text-slate-300">
              {new Date(log.timestamp).toLocaleDateString()} - {(log.symptoms || []).join(', ') || 'No symptoms listed'} (Severity {log.severity})
            </p>
          ))
        ) : (
          <p className="mt-2 text-sm text-slate-300">No activity yet. Add your first log.</p>
        )}
      </div>


      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold">Daily Check-In</h2>
          <p className="mt-0.5 text-xs text-slate-400">Complete a guided daily wellness check-in to track your health.</p>
          <p className="mt-2 text-sm text-slate-300">Complete your guided daily wellness check-in wizard.</p>
          <button onClick={() => setCheckinOpen(true)} className="mt-4 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 text-white">
            Daily Check-In
          </button>
        </div>
        <StreakCard logs={logs} />
      </div>

      <AIHealthTrendsPanel />
      <WeeklySummaryCard summary={weeklySummary} />
      <CorrelationInsightsCard insights={correlationInsights} />
      <HealthHeatmap logs={logs} />
      <HealthCoachChat logs={logs} />
      <DoctorExportCard
        profile={{ name: user?.displayName || 'User', email: user?.email || '-' }}
        logs={logs}
        insights={correlationInsights}
      />
      <FutureProductFeatures />
      <DailyCheckInWizard open={checkinOpen} onClose={() => setCheckinOpen(false)} />
      <OnboardingModal />
    </div>
  )
}

export default DashboardPage
