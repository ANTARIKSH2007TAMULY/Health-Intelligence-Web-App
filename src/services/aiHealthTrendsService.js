import { collection, getDocs, query, where, orderBy } from 'firebase/firestore'
import { db, ensureFirebaseConfigured } from './firebase'

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

const SYSTEM_PROMPT = `You are an advanced AI Predictive Health Intelligence Engine.
Your goal is to analyze user health patterns, detect trends, and provide predictive intelligence.
Respond with a JSON object that has the exactly following structure:
{
  "insightSummary": "A summary of their health behavior and metrics over the selected period.",
  "riskLevel": "Low" | "Medium" | "High",
  "recommendations": ["Recommendation 1", "Recommendation 2"],
  "behavioralSuggestions": ["Behavioral shift 1", "Behavioral shift 2"],
  "warningFlags": ["Any significant anomalies" - or empty array]
}
Ensure the output is pure JSON and contains no markdown code blocks formatting. Start with {`

let cachedInsights = null;
let lastFetchTime = 0;
const CACHE_TTL = 1000 * 60 * 15; // 15 mins cache

const calculateTrend = (recent, historical) => {
  if (historical === 0) return 'stable'
  const diff = ((recent - historical) / historical) * 100
  if (diff > 5) return 'increasing'
  if (diff < -5) return 'decreasing'
  return 'stable'
}

const getAverage = (arr, key) => arr.length ? arr.reduce((acc, obj) => acc + (Number(obj[key]) || 0), 0) / arr.length : 0

const analyzeMoodStability = (logs) => {
  const stresses = logs.map(l => Number(l.stressLevel) || 3) 
  const avg = getAverage(logs, 'stressLevel') || 3
  const variance = stresses.reduce((acc, val) => acc + Math.pow(val - avg, 2), 0) / (stresses.length || 1)
  if (variance > 2) return 'low'
  if (variance > 1) return 'medium'
  return 'high'
}

export const generateAIHealthInsights = async (userId, forceRefresh = false) => {
  if (!forceRefresh && cachedInsights && (Date.now() - lastFetchTime) < CACHE_TTL) {
    return cachedInsights;
  }

  ensureFirebaseConfigured()

  const now = new Date()
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)

  const logsRef = collection(db, 'users', userId, 'healthLogs')
  const logsQuery = query(logsRef, where('timestamp', '>=', thirtyDaysAgo.toISOString()), orderBy('timestamp', 'desc'))
  
  let logs = []
  try {
    const snapshot = await getDocs(logsQuery)
    logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (err) {
    console.error("Error fetching health logs from users collection:", err)
    return null
  }

  const recentLogs = logs.filter(l => new Date(l.timestamp) >= sevenDaysAgo)
  
  const avgSleep = getAverage(recentLogs, 'sleepHours')
  const avgWater = getAverage(recentLogs, 'waterIntake')
  const avgSteps = getAverage(recentLogs, 'steps') || 5000 
  
  const histSleep = getAverage(logs, 'sleepHours')
  const histWater = getAverage(logs, 'waterIntake')
  
  const moodVariability = analyzeMoodStability(recentLogs)
  const activityConsistency = recentLogs.length > 0 ? `${Math.round((recentLogs.length / 7) * 100)}%` : '0%'

  const detectedPatterns = []
  const sleepTrend = calculateTrend(avgSleep, histSleep)
  const waterTrend = calculateTrend(avgWater, histWater)

  if (sleepTrend === 'decreasing') detectedPatterns.push('Sleep trend has been declining recently.')
  if (sleepTrend === 'increasing') detectedPatterns.push('Sleep duration has improved.')
  if (waterTrend === 'decreasing') detectedPatterns.push('Hydration levels have dropped compared to the 30-day average.')
  
  const payload = {
    user_health_summary: {
      avg_sleep: Number(avgSleep.toFixed(1)),
      avg_water: Number(avgWater.toFixed(1)),
      avg_steps: Number(avgSteps.toFixed(0)),
      mood_variability: moodVariability,
      activity_consistency: activityConsistency
    },
    detected_patterns: detectedPatterns,
    time_window: '7_days'
  }

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) throw new Error('Gemini API Key missing.')

  let aiResult = {}
  try {
    const prompt = `${SYSTEM_PROMPT}\n\nUser Profile Data:\n${JSON.stringify(payload, null, 2)}`
    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    })

    const data = await response.json()
    if (!response.ok) throw new Error('Gemini request failed.')

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    let cleanedJSON = text.replace(/```json/g, '').replace(/```/g, '').trim()
    aiResult = JSON.parse(cleanedJSON)
  } catch (error) {
    console.error("Gemini Parsing error", error)
    aiResult = {
      insightSummary: "Unable to load predictive insights. Continue logging your data.",
      riskLevel: "Medium",
      recommendations: ["Stay hydrated", "Maintain a regular sleep schedule"],
      behavioralSuggestions: ["Log symptoms consistently"],
      warningFlags: []
    }
  }

  cachedInsights = { payload_used: payload, insights: aiResult }
  lastFetchTime = Date.now()
  return cachedInsights
}
