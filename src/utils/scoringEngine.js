import { detectPatterns } from './patternEngine'
import { safeAverage } from './helpers'

export const calculateHealthScore = (logs = [], goals = {}) => {
  if (!logs.length) return { score: 78, zone: 'yellow' }

  const avgSeverity = safeAverage(logs.map((l) => Number(l.severity)))
  const avgSleep = safeAverage(logs.map((l) => Number(l.sleepHours)))
  const avgHydration = safeAverage(logs.map((l) => Number(l.waterIntake)))
  const avgStress = safeAverage(logs.map((l) => Number(l.stressLevel)))
  const avgExercise = safeAverage(logs.map((l) => Number(l.exerciseMinutes)))
  const patterns = detectPatterns(logs)

  let score = 100
  score -= avgSeverity * 3.2
  score -= Math.max(0, (goals.sleepGoal || 8) - avgSleep) * 4
  score -= Math.max(0, (goals.hydrationGoal || 2.5) - avgHydration) * 7
  score -= Math.max(0, avgStress - 5) * 4
  score += Math.min(10, avgExercise / 12)
  score -= patterns.repeatedSymptoms.length * 2

  const normalized = Math.max(0, Math.min(100, Math.round(score)))
  const zone = normalized >= 75 ? 'green' : normalized >= 45 ? 'yellow' : 'red'
  return { score: normalized, zone }
}
