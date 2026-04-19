import { useMemo } from 'react'
import { detectPatterns } from '../utils/patternEngine'

const usePatternDetection = (logs) => useMemo(() => detectPatterns(logs), [logs])

export default usePatternDetection
