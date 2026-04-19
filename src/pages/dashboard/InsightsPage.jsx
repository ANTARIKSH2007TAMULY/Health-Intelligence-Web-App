import { useContext } from 'react'
import { HealthContext } from '../../context/HealthContext'
import InsightPanel from '../../components/insights/InsightPanel'

const InsightsPage = () => {
  const { insights } = useContext(HealthContext)
  return <InsightPanel bundle={insights} />
}

export default InsightsPage
