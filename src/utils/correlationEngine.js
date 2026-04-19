import { safeAverage } from './helpers'
import { calculateHealthScore } from './scoringEngine'

export const getCorrelationInsights = (logs = []) => {
  if (!logs.length) return ['Recurring trend detected: add more logs to unlock correlation insights.']

  const lowSleepHeadache = logs.filter(
    (log) => Number(log.sleepHours) < 6 && (log.symptoms || []).some((s) => s.toLowerCase().includes('headache')),
  ).length
  const lowHydrationFatigue = logs.filter(
    (log) => Number(log.waterIntake) < 2 && (log.symptoms || []).some((s) => s.toLowerCase().includes('fatigue')),
  ).length
  const highStressLogs = logs.filter((log) => Number(log.stressLevel) >= 7)
  const highStressScore = calculateHealthScore(highStressLogs, {}).score
  const baselineScore = calculateHealthScore(logs, {}).score
  const poorSleepRecurring = logs.filter((log) => Number(log.sleepHours) < 6 && (log.symptoms || []).length >= 2).length
  const avgStress = safeAverage(logs.map((log) => Number(log.stressLevel)))

  const insights = []
  if (lowSleepHeadache >= 2) insights.push('Low sleep and headache episodes may be associated in your recent logs.')
  if (lowHydrationFatigue >= 2) insights.push('Pattern suggests dehydration could be associated with fatigue trends.')
  if (highStressLogs.length >= 3 && highStressScore < baselineScore)
    insights.push('Higher stress periods may be associated with lower health score patterns.')
  if (poorSleepRecurring >= 2) insights.push('Recurring trend detected: poor sleep could be associated with repeated symptom clusters.')
  if (!insights.length) insights.push(`Pattern suggests currently weak correlation signals with average stress near ${avgStress.toFixed(1)}.`)

  return insights
}
