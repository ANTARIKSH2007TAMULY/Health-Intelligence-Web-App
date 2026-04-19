import { DISCLAIMER } from '../utils/constants'
import { detectPatterns } from '../utils/patternEngine'

export const generateInsightBundle = ({ logs = [], profile = {} }) => {
  const patterns = detectPatterns(logs)
  const insights = []
  const recommendations = []
  const preventiveTips = []

  if (patterns.sleepCorrelation) {
    insights.push('Sleep trend may indicate stronger symptoms after short rest nights.')
    recommendations.push('Consider stabilizing bedtime and sleep duration near your goal.')
  }
  if (patterns.stressCorrelation) {
    insights.push('Pattern suggests symptom intensity could be associated with higher stress periods.')
    recommendations.push('Add stress reduction routines such as breathing or short walks.')
  }
  if (patterns.hydrationCorrelation) {
    insights.push('Hydration pattern may indicate symptom variability on low water intake days.')
    preventiveTips.push('Consider spreading hydration throughout the day.')
  }
  if (patterns.increasingSeverity) {
    insights.push('Recent symptom severity trend may indicate an upward pattern.')
    recommendations.push('Consider consulting a professional if this pattern continues.')
  }

  if (!insights.length) {
    insights.push('Current trend appears relatively stable with manageable variability.')
  }

  return {
    insights,
    recommendations,
    riskLevel: patterns.increasingSeverity ? 'Elevated' : patterns.repeatedSymptoms.length ? 'Moderate' : 'Low',
    preventiveTips: preventiveTips.length ? preventiveTips : ['Maintain consistent sleep, hydration, and activity habits.'],
    disclaimer: DISCLAIMER,
    profileContext: profile.name || 'User',
  }
}
