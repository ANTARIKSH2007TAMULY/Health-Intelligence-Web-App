import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const ChartEmptyState = () => (
  <div className="flex h-full items-center justify-center text-center text-sm text-slate-300">
    No data available yet. Add your first log.
  </div>
)

const tooltipStyle = {
  contentStyle: {
    backgroundColor: '#1e293b',
    border: '1px solid #475569',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
  },
  labelStyle: { color: '#f1f5f9', fontWeight: 600 },
  itemStyle: { color: '#e2e8f0' },
  cursor: { stroke: '#94a3b8' },
}

const axisTickStyle = { fill: '#94a3b8', fontSize: 12 }
const legendStyle = { color: '#cbd5e1' }

export const SeverityLineChart = ({ data }) => (
  <div className="glass-card h-72 p-4">
    <h4 className="mb-2 text-sm font-semibold">Severity Trend</h4>
    {!data?.length ? (
      <ChartEmptyState />
    ) : (
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#64748b44" />
          <XAxis dataKey="label" tick={axisTickStyle} />
          <YAxis tick={axisTickStyle} />
          <Tooltip {...tooltipStyle} />
          <Line type="monotone" dataKey="severity" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#22d3ee', r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    )}
  </div>
)

export const HabitBarChart = ({ data }) => (
  <div className="glass-card h-72 p-4">
    <h4 className="mb-2 text-sm font-semibold">Sleep & Hydration</h4>
    {!data?.length ? (
      <ChartEmptyState />
    ) : (
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#64748b44" />
          <XAxis dataKey="label" tick={axisTickStyle} />
          <YAxis tick={axisTickStyle} />
          <Tooltip {...tooltipStyle} />
          <Legend wrapperStyle={legendStyle} />
          <Bar dataKey="sleepHours" fill="#2dd4bf" name="Sleep (hrs)" />
          <Bar dataKey="waterIntake" fill="#8b5cf6" name="Water (L)" />
        </BarChart>
      </ResponsiveContainer>
    )}
  </div>
)

export const SymptomPieChart = ({ data }) => (
  <div className="glass-card h-72 p-4">
    <h4 className="mb-2 text-sm font-semibold">Recurring Symptoms</h4>
    {!data?.length ? (
      <ChartEmptyState />
    ) : (
      <ResponsiveContainer width="100%" height="85%">
        <PieChart>
          <Tooltip {...tooltipStyle} />
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} fill="#38bdf8" label={({ name }) => name} />
        </PieChart>
      </ResponsiveContainer>
    )}
  </div>
)
