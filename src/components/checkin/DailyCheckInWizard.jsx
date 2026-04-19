import { useMemo, useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import useAuth from '../../hooks/useAuth'
import { createDailyCheckin } from '../../services/dailyCheckinService'

const steps = [
  { key: 'mood', label: 'Mood' },
  { key: 'sleepHours', label: 'Sleep Hours' },
  { key: 'hydration', label: 'Hydration (L)' },
  { key: 'stress', label: 'Stress (1-10)' },
  { key: 'exercise', label: 'Exercise Minutes' },
  { key: 'symptoms', label: 'Symptoms' },
  { key: 'notes', label: 'Notes' },
]

const initialForm = {
  mood: 'Neutral',
  sleepHours: 7,
  hydration: 2,
  stress: 5,
  exercise: 20,
  symptoms: '',
  notes: '',
}

const DailyCheckInWizard = ({ open, onClose }) => {
  const { user } = useAuth()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const progress = useMemo(() => Math.round(((step + 1) / steps.length) * 100), [step])

  if (!open) return null

  const current = steps[step]
  const canNext = form[current.key] !== '' && form[current.key] !== null
  const totalSteps = steps.length
  const isFinalStep = step === totalSteps - 1

  const save = async () => {
    if (!user?.uid) {
      toast.error('Please sign in to submit check-in.')
      return
    }
    await createDailyCheckin({
      userId: user.uid,
      mood: form.mood,
      sleepHours: Number(form.sleepHours),
      hydration: Number(form.hydration),
      stress: Number(form.stress),
      exercise: Number(form.exercise),
      symptoms: form.symptoms
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      notes: form.notes,
      timestamp: new Date().toISOString(),
    })
    toast.success('Daily check-in saved.')
    setStep(0)
    setForm(initialForm)
    onClose()
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    if (step !== totalSteps - 1) return
    try {
      setIsSubmitting(true)
      await save()
    } catch {
      toast.error('Failed to save check-in.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
      <div className="glass-card w-full max-w-xl p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Daily Health Check-In</h3>
          <button type="button" onClick={onClose} className="rounded-lg bg-white/10 px-3 py-1">Close</button>
        </div>
        <form onSubmit={handleFormSubmit} className="pointer-events-auto">
          <div className="mb-4 h-2 rounded-full bg-white/10">
            <div className="h-2 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" style={{ width: `${progress}%` }} />
          </div>
          <p className="mb-3 text-sm text-slate-300">Step {step + 1} of {steps.length}: {current.label}</p>
          <AnimatePresence mode="wait">
            <Motion.div
              key={current.key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-3"
            >
              {current.key === 'mood' && (
                <select className="w-full rounded-xl bg-white/10 p-3" value={form.mood} onChange={(e) => setForm((prev) => ({ ...prev, mood: e.target.value }))}>
                  {['Great', 'Good', 'Neutral', 'Low', 'Exhausted'].map((mood) => <option key={mood}>{mood}</option>)}
                </select>
              )}
              {['sleepHours', 'hydration', 'stress', 'exercise'].includes(current.key) && (
                <input
                  type="number"
                  min="0"
                  className="w-full rounded-xl bg-white/10 p-3"
                  value={form[current.key]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [current.key]: e.target.value }))}
                />
              )}
              {current.key === 'symptoms' && (
                <input
                  className="w-full rounded-xl bg-white/10 p-3"
                  placeholder="Comma separated symptoms"
                  value={form.symptoms}
                  onChange={(e) => setForm((prev) => ({ ...prev, symptoms: e.target.value }))}
                />
              )}
              {current.key === 'notes' && (
                <textarea
                  rows="4"
                  className="w-full rounded-xl bg-white/10 p-3"
                  placeholder="Additional notes"
                  value={form.notes}
                  onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                />
              )}
            </Motion.div>
          </AnimatePresence>
          <div className="relative z-20 mt-5 flex justify-between pointer-events-auto">
            <button type="button" disabled={step === 0} onClick={() => setStep((prev) => Math.max(0, prev - 1))} className="rounded-xl bg-white/10 px-4 py-2 disabled:opacity-40">Back</button>
            {isFinalStep ? (
              <button
                type="submit"
                disabled={Boolean(isSubmitting)}
                onClick={() => console.log('Final step submit clicked')}
                className="relative z-50 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 px-4 py-2 disabled:opacity-60"
              >
                {isSubmitting ? 'Saving...' : 'Submit'}
              </button>
            ) : (
              <button type="button" disabled={!canNext} onClick={() => setStep((prev) => Math.min(steps.length - 1, prev + 1))} className="rounded-xl bg-cyan-500 px-4 py-2 disabled:opacity-40">Next</button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default DailyCheckInWizard
