import { getCoachResponse } from './chatCoachService'

const SYSTEM_PROMPT = `You are a wellness support assistant.
You provide general health pattern insights.
You do NOT diagnose diseases.
Always use safe language such as:
may indicate,
could be associated with,
monitor symptoms,
consult a healthcare professional.
Never claim medical diagnosis.`

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

const formatLogsContext = (logs = []) =>
  logs
    .slice(0, 12)
    .map(
      (log, idx) =>
        `${idx + 1}) symptoms=${(log.symptoms || []).join(', ') || 'none'}, severity=${log.severity}, sleep=${log.sleepHours}, hydration=${log.waterIntake}, stress=${log.stressLevel}`,
    )
    .join('\n')

export const getAIHealthCoachReply = async ({ question, logs = [] }) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  console.log('Gemini API key exists:', Boolean(apiKey))
  if (!apiKey) {
    return { text: getCoachResponse({ question, logs }), usedFallback: true, error: 'Missing Gemini API key' }
  }

  try {
    const prompt = `${SYSTEM_PROMPT}

User question: ${question}
Recent logs:
${formatLogsContext(logs)}

Respond with concise non-diagnostic wellness guidance.`

    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    })

    console.log('Gemini response status:', response.status)
    const data = await response.json()
    if (!response.ok) {
      console.error('Gemini request failed.')
      throw new Error('Gemini request failed')
    }
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
    return { text: text || getCoachResponse({ question, logs }), usedFallback: !text, error: text ? null : 'Empty Gemini response' }
  } catch (error) {
    return { text: getCoachResponse({ question, logs }), usedFallback: true, error: error?.message || 'Gemini request failed' }
  }
}
