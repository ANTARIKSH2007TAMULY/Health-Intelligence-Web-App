const MetricCard = ({ title, value, subtitle, description }) => (
  <div className="glass-card p-5">
    <p className="text-sm text-slate-300">{title}</p>
    {description && <p className="mt-0.5 text-xs text-slate-400">{description}</p>}
    <h3 className="mt-2 text-3xl font-semibold">{value}</h3>
    {subtitle && <p className="mt-2 text-xs text-slate-400">{subtitle}</p>}
  </div>
)

export default MetricCard
