import { useState, useEffect } from 'react'
import useAuth from '../../hooks/useAuth'
import { generateAIHealthInsights } from '../../services/aiHealthTrendsService'
import { FaBolt, FaExclamationTriangle, FaCheckCircle, FaChartLine } from 'react-icons/fa'

const AIHealthTrendsPanel = () => {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?.uid) return
    generateAIHealthInsights(user.uid)
      .then(res => {
        setData(res)
        setLoading(false)
      })
      .catch(err => {
        console.error("Trends panel error:", err)
        setLoading(false)
      })
  }, [user?.uid])

  if (loading) {
    return (
      <div className="glass-card p-6 flex flex-col justify-center items-center h-48">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
        <p className="mt-4 text-sm text-slate-300">AI is analyzing your recent health patterns...</p>
      </div>
    )
  }

  if (!data) return null;

  const { insights, payload_used } = data
  const isHighRisk = insights.riskLevel === 'High'
  const isMedRisk = insights.riskLevel === 'Medium'

  return (
    <div className="glass-card p-6 border-t-2 border-cyan-500/50">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <FaBolt className="text-cyan-400" /> Predictive Health Intelligence
          </h2>
          <p className="text-xs text-slate-400 mt-1">AI-powered trend analysis based on your recent activity.</p>
        </div>
        <div className={`px-3 py-1 rounded-full border text-xs font-bold uppercase flex items-center gap-1 ${isHighRisk ? 'border-rose-500 bg-rose-500/20 text-rose-300' : isMedRisk ? 'border-amber-500 bg-amber-500/20 text-amber-300' : 'border-emerald-500 bg-emerald-500/20 text-emerald-300'}`}>
          {isHighRisk ? <FaExclamationTriangle /> : <FaCheckCircle />}
          Risk: {insights.riskLevel}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-400 mb-1">Avg Sleep (7d)</p>
          <p className="text-lg font-bold text-white">{payload_used.user_health_summary.avg_sleep} hrs</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-400 mb-1">Consistency (7d)</p>
          <p className="text-lg font-bold text-white">{payload_used.user_health_summary.activity_consistency}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-slate-400 mb-1">Mood Stability</p>
          <p className="text-lg font-bold text-white capitalize">{payload_used.user_health_summary.mood_variability}</p>
        </div>
      </div>

      <div className="bg-black/20 rounded-xl p-4 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none transform translate-x-12 -translate-y-12"></div>
        <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-2">
           <FaChartLine className="text-violet-400" /> AI Executive Summary
        </h3>
        <p className="text-sm text-slate-200 leading-relaxed max-w-3xl">
          {insights.insightSummary}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div>
          <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Recommendations</h4>
          <ul className="space-y-2">
            {insights.recommendations.map((rec, i) => (
              <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                <FaCheckCircle className="text-cyan-500 mt-0.5 shrink-0" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Warnings / Alerts</h4>
          {insights.warningFlags && insights.warningFlags.length > 0 ? (
            <ul className="space-y-2">
              {insights.warningFlags.map((warn, i) => (
                <li key={i} className="text-sm text-rose-300 flex items-start gap-2 p-2 rounded-md bg-rose-500/10 border border-rose-500/20">
                  <FaExclamationTriangle className="mt-0.5 shrink-0 text-rose-400" />
                  <span>{warn}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400 italic">No significant anomalies detected.</p>
          )}
        </div>
      </div>

    </div>
  )
}

export default AIHealthTrendsPanel
