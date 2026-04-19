import { safeAverage } from './helpers'

export const detectPatterns = (logs = []) => {
  if (!logs.length) {
    return {
      repeatedSymptoms: [],
      recurringFrequency: {},
      increasingSeverity: false,
      sleepCorrelation: null,
      hydrationCorrelation: null,
      stressCorrelation: null,
      timeBasedRecurrence: [],
    }
  }

  const symptomCount = {}
  const sorted = [...logs].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
  const severities = sorted.map((log) => Number(log.severity || 0))

  sorted.forEach((log) => {
    log.symptoms?.forEach((s) => {
      symptomCount[s] = (symptomCount[s] || 0) + 1
    })
  })

  const repeatedSymptoms = Object.entries(symptomCount)
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([symptom, count]) => ({ symptom, count }))

  const increasingSeverity = severities.slice(-3).every((v, idx, arr) => idx === 0 || v >= arr[idx - 1])
  const avgSeverity = safeAverage(severities)
  const lowSleepSeverity = safeAverage(sorted.filter((log) => Number(log.sleepHours) < 6).map((log) => Number(log.severity)))
  const lowHydrationSeverity = safeAverage(sorted.filter((log) => Number(log.waterIntake) < 2).map((log) => Number(log.severity)))
  const highStressSeverity = safeAverage(sorted.filter((log) => Number(log.stressLevel) > 7).map((log) => Number(log.severity)))

  const sleepCorrelation = lowSleepSeverity > avgSeverity ? 'Higher severity may indicate association with poor sleep.' : null
  const hydrationCorrelation =
    lowHydrationSeverity > avgSeverity ? 'Pattern suggests hydration may influence symptom intensity.' : null
  const stressCorrelation = highStressSeverity > avgSeverity ? 'Higher stress could be associated with stronger symptoms.' : null

  const byHour = {}
  sorted.forEach((log) => {
    const hour = new Date(log.timestamp).getHours()
    byHour[hour] = (byHour[hour] || 0) + 1
  })

  const timeBasedRecurrence = Object.entries(byHour)
    .filter(([, count]) => count >= 2)
    .map(([hour, count]) => ({ hour: Number(hour), count }))

  return {
    repeatedSymptoms,
    recurringFrequency: symptomCount,
    increasingSeverity,
    sleepCorrelation,
    hydrationCorrelation,
    stressCorrelation,
    timeBasedRecurrence,
  }
}
