import { useMemo } from 'react'
import { calculateHealthScore } from '../utils/scoringEngine'

const useHealthScore = (logs, goals) => useMemo(() => calculateHealthScore(logs, goals), [logs, goals])

export default useHealthScore
