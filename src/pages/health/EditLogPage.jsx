import { useContext, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import SymptomLogForm from '../../components/forms/SymptomLogForm'
import { HealthContext } from '../../context/HealthContext'

const EditLogPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { logs, editLog } = useContext(HealthContext)
  const selected = useMemo(() => logs.find((item) => item.id === id), [id, logs])

  if (!selected) return <p>Log not found.</p>

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">Edit Log</h1>
      <SymptomLogForm
        initialValues={{ ...selected, timestamp: String(selected.timestamp).slice(0, 16), customSymptom: '' }}
        cta="Update Log"
        onSubmit={async (payload) => {
          await editLog(id, payload)
          navigate('/history')
        }}
      />
    </div>
  )
}

export default EditLogPage
