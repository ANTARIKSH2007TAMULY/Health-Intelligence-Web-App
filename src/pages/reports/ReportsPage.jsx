import { useContext } from 'react'
import { HealthContext } from '../../context/HealthContext'
import useAuth from '../../hooks/useAuth'
import ReportCard from '../../components/reports/ReportCard'
import { generatePdfReport } from '../../services/reportService'

const ReportsPage = () => {
  const { logs, insights } = useContext(HealthContext)
  const { user } = useAuth()
  const alerts = insights.recommendations.map((item) => ({ message: item }))

  return (
    <ReportCard
      onDownload={() =>
        generatePdfReport({
          profile: { name: user?.displayName || 'User', email: user?.email || '' },
          logs: logs.slice(0, 30),
          insights: insights.insights,
          alerts,
        })
      }
    />
  )
}

export default ReportsPage
