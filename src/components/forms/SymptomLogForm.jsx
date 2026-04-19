import { useMemo, useState } from 'react'
import { SYMPTOM_OPTIONS, MOOD_OPTIONS } from '../../utils/constants'
import { validateLogForm } from '../../utils/validators'

const initialState = {
  symptoms: [],
  customSymptom: '',
  severity: 5,
  duration: '',
  notes: '',
  mood: 'Neutral',
  stressLevel: 5,
  sleepHours: 7,
  waterIntake: 2,
  exerciseMinutes: 20,
  timestamp: new Date().toISOString().slice(0, 16),
}

const inputClass =
  'w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40'

const SymptomLogForm = ({ initialValues = initialState, onSubmit, cta = 'Save Log', isSubmitting = false }) => {
  const [form, setForm] = useState(initialValues)
  const [errors, setErrors] = useState({})

  const allSymptoms = useMemo(
    () => [...form.symptoms, ...(form.customSymptom ? [form.customSymptom.trim()] : [])].filter(Boolean),
    [form.customSymptom, form.symptoms],
  )

  const handleChange = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = async (event) => {
    event.preventDefault()
    console.log('Submitting form')
    const nextErrors = validateLogForm(form)
    if (Object.keys(nextErrors).length) return setErrors(nextErrors)
    await onSubmit({ ...form, symptoms: allSymptoms })
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card pointer-events-auto relative z-10 space-y-8 p-8">
      {/* ─── Section A: Symptom Details ─── */}
      <section>
        <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-semibold text-cyan-400">
          Symptom Details
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {/* Symptoms */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Symptoms <span className="text-rose-400">*</span>
            </label>
            <select
              multiple
              value={form.symptoms}
              onChange={(e) => handleChange('symptoms', [...e.target.selectedOptions].map((o) => o.value))}
              className={`${inputClass} min-h-[120px]`}
            >
              {SYMPTOM_OPTIONS.map((symptom) => (
                <option key={symptom} className="bg-slate-900 py-1">{symptom}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-400">Hold Ctrl/Cmd to select multiple symptoms</p>
            {errors.symptoms && <p className="mt-1 text-xs text-rose-400">{errors.symptoms}</p>}
          </div>

          {/* Custom Symptom */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Custom Symptom</label>
            <input
              type="text"
              className={inputClass}
              placeholder="e.g. Migraine, Joint stiffness"
              value={form.customSymptom}
              onChange={(e) => handleChange('customSymptom', e.target.value)}
            />
            <p className="mt-1 text-xs text-slate-400">Add a symptom not listed above</p>
          </div>

          {/* Notes */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-200">Notes</label>
            <textarea
              className={`${inputClass} resize-none`}
              rows="3"
              placeholder="Describe what happened, triggers, or additional context"
              value={form.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
            />
            <p className="mt-1 text-xs text-slate-400">Any extra details to share with your health coach</p>
          </div>
        </div>
      </section>

      {/* ─── Section B: Severity & Duration ─── */}
      <section>
        <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-semibold text-cyan-400">
          Severity &amp; Duration
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {/* Duration */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Duration <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              className={inputClass}
              placeholder="e.g. 2 hours, 3 days"
              value={form.duration}
              onChange={(e) => handleChange('duration', e.target.value)}
            />
            <p className="mt-1 text-xs text-slate-400">How long the symptoms have lasted</p>
            {errors.duration && <p className="mt-1 text-xs text-rose-400">{errors.duration}</p>}
          </div>

          {/* Timestamp */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Date &amp; Time
            </label>
            <input
              type="datetime-local"
              className={inputClass}
              value={form.timestamp}
              onChange={(e) => handleChange('timestamp', e.target.value)}
            />
            <p className="mt-1 text-xs text-slate-400">When the symptoms started</p>
            {errors.timestamp && <p className="mt-1 text-xs text-rose-400">{errors.timestamp}</p>}
          </div>

          {/* Severity */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Severity <span className="text-rose-400">*</span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={form.severity}
              onChange={(e) => handleChange('severity', Number(e.target.value))}
              className="mt-2 w-full accent-cyan-500"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>1 – Mild</span>
              <span className="text-base font-semibold text-white">{form.severity}</span>
              <span>10 – Severe</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section C: Wellness Context ─── */}
      <section>
        <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-semibold text-cyan-400">
          Wellness Context
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {/* Sleep Hours */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Sleep Hours</label>
            <input
              type="number"
              step="0.5"
              min="0"
              max="24"
              className={inputClass}
              placeholder="e.g. 7"
              value={form.sleepHours}
              onChange={(e) => handleChange('sleepHours', Number(e.target.value))}
            />
            <p className="mt-1 text-xs text-slate-400">Hours of sleep last night</p>
            {errors.sleepHours && <p className="mt-1 text-xs text-rose-400">{errors.sleepHours}</p>}
          </div>

          {/* Water Intake */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Water Intake</label>
            <input
              type="number"
              step="0.1"
              min="0"
              className={inputClass}
              placeholder="e.g. 2.0"
              value={form.waterIntake}
              onChange={(e) => handleChange('waterIntake', Number(e.target.value))}
            />
            <p className="mt-1 text-xs text-slate-400">Liters consumed today</p>
            {errors.waterIntake && <p className="mt-1 text-xs text-rose-400">{errors.waterIntake}</p>}
          </div>

          {/* Mood */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Mood</label>
            <select
              className={inputClass}
              value={form.mood}
              onChange={(e) => handleChange('mood', e.target.value)}
            >
              {MOOD_OPTIONS.map((mood) => (
                <option key={mood} className="bg-slate-900">{mood}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-400">Your overall emotional state right now</p>
          </div>

          {/* Stress Level */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Stress Level</label>
            <input
              type="number"
              min="1"
              max="10"
              className={inputClass}
              placeholder="1 (calm) – 10 (very stressed)"
              value={form.stressLevel}
              onChange={(e) => handleChange('stressLevel', Number(e.target.value))}
            />
            <p className="mt-1 text-xs text-slate-400">Scale 1–10, where 10 is extreme stress</p>
          </div>

          {/* Exercise */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-200">Exercise Minutes</label>
            <input
              type="number"
              min="0"
              className={inputClass}
              placeholder="e.g. 30"
              value={form.exerciseMinutes}
              onChange={(e) => handleChange('exerciseMinutes', Number(e.target.value))}
            />
            <p className="mt-1 text-xs text-slate-400">Minutes of physical activity today</p>
          </div>
        </div>
      </section>

      {/* Submit */}
      <button
        type="submit"
        disabled={Boolean(isSubmitting)}
        onClick={() => console.log('Button clicked')}
        className="pointer-events-auto relative z-50 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 py-3 text-base font-semibold text-white shadow-lg transition hover:shadow-cyan-500/25 hover:brightness-110 disabled:opacity-60"
      >
        {isSubmitting ? 'Saving...' : cta}
      </button>
    </form>
  )
}

export default SymptomLogForm
