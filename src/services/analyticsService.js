import axios from 'axios'
import { safeAverage } from '../utils/helpers'

export const getAnalyticsSnapshot = (logs = []) => {
  if (!logs.length) {
    return {
      mostCommonSymptom: 'No data yet',
      averageSeverity: 0,
      sleepCorrelationScore: 0,
      stressVsSeverity: [],
      weekly: [],
      monthly: [],
    }
  }

  const symptomMap = {}
  logs.forEach((log) => log.symptoms?.forEach((symptom) => (symptomMap[symptom] = (symptomMap[symptom] || 0) + 1)))
  const mostCommonSymptom = Object.entries(symptomMap).sort((a, b) => b[1] - a[1])[0]?.[0] || 'No data'

  return {
    mostCommonSymptom,
    averageSeverity: safeAverage(logs.map((log) => log.severity)),
    sleepCorrelationScore: safeAverage(logs.map((log) => (8 - log.sleepHours) * log.severity)),
    stressVsSeverity: logs.map((log) => ({ stress: log.stressLevel, severity: log.severity })),
    weekly: logs.slice(0, 7).map((log) => ({ date: log.timestamp, severity: log.severity })),
    monthly: logs.slice(0, 30).map((log) => ({ date: log.timestamp, severity: log.severity })),
  }
}

export const fetchWellnessArticleFeed = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=3')
  return response.data
}
