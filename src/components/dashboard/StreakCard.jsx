const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString()

const countConsecutive = (logs, predicate) => {
  if (!logs.length) return 0
  let streak = 0
  const sorted = [...logs].sort((x, y) => new Date(y.timestamp) - new Date(x.timestamp))
  let cursor = new Date()
  for (let i = 0; i < 365; i += 1) {
    const match = sorted.find((log) => sameDay(log.timestamp, cursor) && predicate(log))
    if (!match) break
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

const StreakCard = ({ logs }) => {
  const loggingStreak = countConsecutive(logs, () => true)
  const sleepGoalStreak = countConsecutive(logs, (log) => Number(log.sleepHours) >= 7)
  const hydrationStreak = countConsecutive(logs, (log) => Number(log.waterIntake) >= 2)

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold">Streak Tracker</h3>
      <p className="mt-1 text-xs text-slate-400">Track consecutive days of logging, sleep goals, and hydration goals.</p>
      <div className="mt-3 space-y-2 text-sm">
        <p>🔥 {loggingStreak} Day Streak (logging)</p>
        <p>😴 {sleepGoalStreak} Day Sleep Goal Streak</p>
        <p>💧 {hydrationStreak} Day Hydration Streak</p>
      </div>
    </div>
  )
}

export default StreakCard
