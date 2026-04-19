/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/preserve-manual-memoization */
import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import useAuth from '../hooks/useAuth'
import { fetchLogsByUser, createLog, updateLog, deleteLog } from '../services/logService'
import { generateInsightBundle } from '../services/insightEngine'

export const HealthContext = createContext(null)

export const HealthProvider = ({ children }) => {
  const { user } = useAuth()
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(false)

  const reloadLogs = useCallback(async () => {
    if (!user?.uid) {
      setLogs([])
      return
    }
    setLoading(true)
    try {
      const data = await fetchLogsByUser(user.uid)
      setLogs(data)
    } catch {
      toast.error('Could not fetch logs.')
    } finally {
      setLoading(false)
    }
  }, [user?.uid])

  useEffect(() => {
    reloadLogs()
  }, [reloadLogs])

  const addLog = useCallback(
    async (payload) => {
      console.log('Submit start: writing log to Firestore')
      const created = await createLog({ ...payload, userId: user.uid })
      console.log('Firestore addDoc response:', { id: created?.id })
      await reloadLogs()
      return created
    },
    [reloadLogs, user?.uid],
  )

  const editLog = useCallback(
    async (id, payload) => {
      await updateLog(id, payload)
      toast.success('Log updated.')
      await reloadLogs()
    },
    [reloadLogs],
  )

  const removeLog = useCallback(
    async (id) => {
      await deleteLog(id)
      toast.success('Log removed.')
      await reloadLogs()
    },
    [reloadLogs],
  )

  const insights = useMemo(() => generateInsightBundle({ logs }), [logs])

  return (
    <HealthContext.Provider value={{ logs, loading, insights, reloadLogs, addLog, editLog, removeLog }}>
      {children}
    </HealthContext.Provider>
  )
}
