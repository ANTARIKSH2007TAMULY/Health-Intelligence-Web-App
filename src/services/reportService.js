import jsPDF from 'jspdf'
import { DISCLAIMER } from '../utils/constants'

export const generatePdfReport = ({ profile, logs, insights, alerts }) => {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('AI-Powered Personal Health Intelligence Report', 14, 20)
  doc.setFontSize(11)
  doc.text(`Name: ${profile?.name || 'User'}`, 14, 30)
  doc.text(`Email: ${profile?.email || '-'}`, 14, 36)
  doc.text(`Logs in last 30 days: ${logs.length}`, 14, 42)
  doc.text(`Insights generated: ${insights.length}`, 14, 48)
  doc.text(`Active alerts: ${alerts.length}`, 14, 54)
  doc.text('Trends and recommendations:', 14, 64)

  let y = 72
  insights.slice(0, 8).forEach((insight, idx) => {
    doc.text(`${idx + 1}. ${insight}`, 16, y)
    y += 7
  })

  doc.setFontSize(9)
  doc.text(DISCLAIMER, 14, 285)
  doc.save('health-intelligence-report.pdf')
}
