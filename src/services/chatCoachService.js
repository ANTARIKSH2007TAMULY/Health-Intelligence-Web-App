import { getCorrelationInsights } from '../utils/correlationEngine'

export const getCoachResponse = ({ question, logs = [] }) => {
  const input = question.toLowerCase()
  const correlations = getCorrelationInsights(logs)
  const base = 'This is educational guidance only and not a diagnosis. Consider consulting a professional for personalized advice.'

  if (input.includes('tired') || input.includes('fatigue')) {
    return `Your recent pattern suggests fatigue may be associated with sleep, hydration, or stress consistency. ${correlations[0]} ${base}`
  }
  if (input.includes('headache')) {
    return `Headache recurrence could be associated with sleep quality, stress load, and hydration variation. ${correlations[0]} ${base}`
  }

  return `Pattern suggests monitoring sleep, stress, hydration, and symptom timing together may indicate useful trends. ${base}`
}
