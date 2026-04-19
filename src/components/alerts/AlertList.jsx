const AlertList = ({ alerts }) => (
  <div className="space-y-3">
    {alerts.map((alert, idx) => (
      <div key={idx} className="glass-card border-amber-200/30 p-4">
        <p className="font-medium text-amber-200">{alert.type}</p>
        <p className="text-sm text-slate-200">{alert.message}</p>
      </div>
    ))}
  </div>
)

export default AlertList
