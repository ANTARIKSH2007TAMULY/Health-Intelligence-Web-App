const EmptyState = ({ title = 'No data available', description = 'Start by adding your first wellness log.' }) => (
  <div className="glass-card p-6 text-center">
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="mt-2 text-sm text-slate-300">{description}</p>
  </div>
)

export default EmptyState
