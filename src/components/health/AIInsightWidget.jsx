import { useState, useEffect } from 'react'
import useAuth from '../../hooks/useAuth'
import { generateAIHealthInsights } from '../../services/aiHealthTrendsService'
import { FaRobot, FaExclamationCircle } from 'react-icons/fa'

const AIInsightWidget = () => {
  const { user } = useAuth()
  const [data, setData] = useState(null)

  useEffect(() => {
    if (!user?.uid) return
    generateAIHealthInsights(user.uid).then(setData).catch(() => {})
  }, [user?.uid])

  if (!data) return null;

  const { insights } = data
  const isHighRisk = insights.riskLevel === 'High'

  return (
    <div className="glass-card p-4 flex items-start gap-3 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-violet-500/5 to-transparent skew-x-12 translate-x-[-100%] group-hover:animate-[shimmer_2s_infinite]"></div>
      
      <div className={`p-2 rounded-lg shrink-0 ${isHighRisk ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/20 text-cyan-400'}`}>
        {isHighRisk ? <FaExclamationCircle className="w-5 h-5" /> : <FaRobot className="w-5 h-5" />}
      </div>
      
      <div>
        <div className="flex items-center gap-2 mb-0.5">
          <h3 className="text-sm font-semibold text-white">AI Quick Insight</h3>
          <span className={`text-[10px] uppercase font-bold tracking-wider px-1.5 rounded ${isHighRisk ? 'bg-rose-500/20 text-rose-300' : 'bg-white/10 text-slate-300'}`}>
            {insights.riskLevel} Risk
          </span>
        </div>
        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
          {insights.recommendations[0] || insights.insightSummary}
        </p>
      </div>
    </div>
  )
}

export default AIInsightWidget
