const ReportCard = ({ onDownload }) => (
  <div className="glass-card p-6">
    <h2 className="text-xl font-semibold">Monthly Wellness Report</h2>
    <p className="mt-2 text-sm text-slate-300">Generate a PDF including trend summaries, alerts, and recommendations.</p>
    <button onClick={onDownload} className="mt-4 rounded-xl bg-gradient-to-r from-teal-500 to-indigo-500 px-4 py-2 font-medium">
      Download PDF
    </button>
  </div>
)

export default ReportCard
