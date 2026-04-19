import { useContext, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { HealthContext } from '../../context/HealthContext'
import useDebounce from '../../hooks/useDebounce'
import EmptyState from '../../components/common/EmptyState'

const HistoryPage = () => {
  const { logs, removeLog } = useContext(HealthContext)
  const [query, setQuery] = useState('')
  const [severity, setSeverity] = useState('')
  const searchRef = useRef(null)
  const debounced = useDebounce(query)

  const filtered = useMemo(
    () =>
      logs.filter((log) => {
        const symptomText = (log.symptoms || []).join(',').toLowerCase()
        return symptomText.includes(debounced.toLowerCase()) && (!severity || Number(log.severity) === Number(severity))
      }),
    [debounced, logs, severity],
  )

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">History Timeline</h1>
      <div className="glass-card grid gap-3 p-4 md:grid-cols-3">
        <input ref={searchRef} className="rounded-xl bg-white/10 p-3" placeholder="Search symptom" value={query} onChange={(e) => setQuery(e.target.value)} />
        <input className="rounded-xl bg-white/10 p-3" placeholder="Severity filter" value={severity} onChange={(e) => setSeverity(e.target.value)} />
        <button onClick={() => searchRef.current?.focus()} className="rounded-xl bg-white/10 px-3 py-2">Focus Search</button>
      </div>
      {!filtered.length ? (
        <EmptyState />
      ) : (
        filtered.map((log) => (
          <div key={log.id} className="glass-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold">{(log.symptoms || []).join(', ') || 'Custom log'}</h3>
                <p className="text-sm text-slate-300">Severity {log.severity} | {new Date(log.timestamp).toLocaleString()}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/edit-log/${log.id}`} className="rounded-lg border border-cyan-500 bg-cyan-500/10 px-3 py-1.5 text-sm font-medium text-cyan-300 transition-colors hover:bg-cyan-500/20">Edit</Link>
                <button onClick={() => removeLog(log.id)} className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-600">Delete</button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default HistoryPage
