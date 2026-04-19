import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import SymptomLogForm from '../../components/forms/SymptomLogForm'
import { HealthContext } from '../../context/HealthContext'

const AddSymptomPage = () => {
  const { addLog, reloadLogs } = useContext(HealthContext)
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (payload) => {
    console.log('Submitting form')
    try {
      setIsSubmitting(true)
      await addLog(payload)
      await reloadLogs()
      toast.success('Log saved successfully')
      navigate('/dashboard')
    } catch {
      toast.error('Failed to save log')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="pointer-events-auto relative z-10">
      <h1 className="mb-4 text-2xl font-semibold text-white">Add Symptom Log</h1>
      <SymptomLogForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </div>
  )
}

export default AddSymptomPage
