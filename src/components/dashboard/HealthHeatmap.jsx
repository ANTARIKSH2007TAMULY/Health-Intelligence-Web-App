import { useState } from 'react'
import { calculateHealthScore } from '../../utils/scoringEngine'

const getColor = (score, hasData) => {
  if (!hasData) return 'bg-slate-700/40'
  if (score >= 75) return 'bg-emerald-500/70'
  if (score >= 45) return 'bg-amber-400/70'
  return 'bg-rose-500/70'
}

const HealthHeatmap = ({ logs }) => {
  const [hoveredDay, setHoveredDay] = useState(null)

  const days = Array.from({ length: 30 }, (_, idx) => {
    const day = new Date()
    day.setDate(day.getDate() - (29 - idx))
    const dayLogs = logs.filter((log) => new Date(log.timestamp).toDateString() === day.toDateString())
    const hasData = dayLogs.length > 0
    const score = hasData ? calculateHealthScore(dayLogs, {}).score : 0
    return {
      key: day.toISOString(),
      score,
      hasData,
      day: day.getDate(),
      dateStr: day.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
    }
  })

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold">Health Calendar Heatmap</h3>
      <p className="mt-1 text-xs text-slate-400">Visual calendar showing daily wellness status over the past 30 days.</p>
      <div className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-7 md:grid-cols-10">
        {days.map((item) => (
          <div
            key={item.key}
            className={`relative flex h-10 items-center justify-center rounded-md text-xs font-medium transition-transform hover:scale-110 ${getColor(item.score, item.hasData)} ${item.hasData ? 'text-white' : 'text-slate-400'}`}
            onMouseEnter={() => setHoveredDay(item.key)}
            onMouseLeave={() => setHoveredDay(null)}
          >
            {item.day}
            {hoveredDay === item.key && (
              <div className="absolute -top-12 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-white shadow-lg">
                <span className="font-semibold">{item.dateStr}</span>
                <br />
                {item.hasData ? `Score: ${item.score}/100` : 'No health data logged for this date'}
                <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-800" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-300">
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-emerald-500/70" /> Good (75+)</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-amber-400/70" /> Moderate (45–74)</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-rose-500/70" /> Poor (&lt;45)</span>
        <span className="flex items-center gap-1"><span className="inline-block h-3 w-3 rounded bg-slate-700/40" /> No Data</span>
      </div>
    </div>
  )
}

export default HealthHeatmap
