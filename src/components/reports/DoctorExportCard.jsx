import { generatePdfReport } from '../../services/reportService'
import { detectPatterns } from '../../utils/patternEngine'

const DoctorExportCard = ({ profile, logs, insights }) => {
  const generateDoctorReport = () => {
    const patterns = detectPatterns(logs)
    const recommendations = [
      ...insights.slice(0, 4),
      'Pattern suggests reviewing sleep, hydration, and stress consistency.',
      'Consider consulting a professional for persistent or worsening trends.',
    ]
    const alerts = patterns.repeatedSymptoms.map((item) => ({ message: `${item.symptom} recurring ${item.count} times` }))
    generatePdfReport({
      profile,
      logs: logs.slice(0, 30),
      insights: recommendations,
      alerts,
    })
  }

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold">Doctor Report Export Mode</h3>
      <p className="mt-2 text-sm text-slate-300">
        Includes 30-day symptom timeline, severity trend, recurring patterns, recommendations, and PDF download.
      </p>
      <button onClick={generateDoctorReport} className="mt-4 rounded-xl bg-violet-500 px-4 py-2">
        Generate Doctor Report
      </button>
    </div>
  )
}

export default DoctorExportCard
