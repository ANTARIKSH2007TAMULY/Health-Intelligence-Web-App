import { calculateHealthScore } from '../utils/scoringEngine'
import { safeAverage } from '../utils/helpers'

const inLastSevenDays = (timestamp) => {
  const now = Date.now()
  const past = now - 7 * 24 * 60 * 60 * 1000
  return new Date(timestamp).getTime() >= past
}

export const buildWeeklySummary = (logs = []) => {
  const weeklyLogs = logs.filter((log) => inLastSevenDays(log.timestamp))
  const score = calculateHealthScore(weeklyLogs, {}).score

  const symptomCount = {}
  weeklyLogs.forEach((log) => (log.symptoms || []).forEach((s) => (symptomCount[s] = (symptomCount[s] || 0) + 1)))
  const recurring = Object.entries(symptomCount).filter(([, count]) => count >= 2)

  const avgSleep = safeAverage(weeklyLogs.map((log) => Number(log.sleepHours)))
  const avgHydration = safeAverage(weeklyLogs.map((log) => Number(log.waterIntake)))
  const avgStress = safeAverage(weeklyLogs.map((log) => Number(log.stressLevel)))
  const previousLogs = logs.filter((log) => !inLastSevenDays(log.timestamp)).slice(0, weeklyLogs.length || 1)
  const previousSleep = safeAverage(previousLogs.map((log) => Number(log.sleepHours)))

  const trendSummary = [
    ...recurring.slice(0, 2).map(([symptom, count]) => `${symptom} appeared ${count} times this week.`),
    previousSleep
      ? `Average sleep ${avgSleep >= previousSleep ? 'improved' : 'dropped'} by ${Math.abs(avgSleep - previousSleep).toFixed(1)} hours.`
      : 'Not enough prior data for week-over-week sleep comparison.',
  ]

  return {
    weeklyAverageHealthScore: score,
    recurringSymptomCount: recurring.length,
    averageSleep: avgSleep,
    hydrationAverage: avgHydration,
    stressAverage: avgStress,
    trendSummary,
    weeklyLogCount: weeklyLogs.length,
  }
}
