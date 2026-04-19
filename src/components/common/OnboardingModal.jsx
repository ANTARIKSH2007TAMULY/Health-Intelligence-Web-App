import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../services/firebase'
import useAuth from '../../hooks/useAuth'
import toast from 'react-hot-toast'

const REQUIRED_FIELDS = ['name', 'age', 'gender']

const OnboardingModal = () => {
  const { user } = useAuth()
  const [show, setShow] = useState(false)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    hydrationGoal: 2.5,
    sleepGoal: 8,
  })

  useEffect(() => {
    if (!user?.uid) return
    const checkProfile = async () => {
      const snap = await getDoc(doc(db, 'users', user.uid))
      const data = snap.exists() ? snap.data() : {}
      const incomplete =
        !data.name?.trim() ||
        !data.age ||
        !data.gender?.trim() ||
        !data.sleepGoal ||
        !data.hydrationGoal
      if (incomplete) {
        setForm((prev) => ({ ...prev, ...data }))
        setShow(true)
      }
    }
    checkProfile()
  }, [user?.uid])

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.age || Number(form.age) < 1 || Number(form.age) > 120) next.age = 'Enter a valid age (1–120)'
    if (!form.gender) next.gender = 'Please select your gender'
    return next
  }

  const handleSave = async () => {
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) return setErrors(nextErrors)
    setSaving(true)
    try {
      await setDoc(doc(db, 'users', user.uid), { ...form, email: user.email }, { merge: true })
      toast.success('Profile saved! Welcome aboard 🎉')
      setShow(false)
    } catch {
      toast.error('Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      const copy = { ...prev }
      delete copy[key]
      return copy
    })
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl"
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 40 }}
            transition={{ type: 'spring', damping: 22, stiffness: 260 }}
          >
            {/* Header */}
            <div className="mb-6 text-center">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 text-2xl shadow-lg">
                ✨
              </div>
              <h2 className="text-2xl font-bold text-white">Complete Your Health Profile</h2>
              <p className="mt-1 text-sm text-slate-300">
                Help us personalize your health dashboard and wellness insights.
              </p>
            </div>

            {/* Fields */}
            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-200">
                  Name <span className="text-rose-400">*</span>
                </label>
                <input
                  id="onboarding-name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={(e) => update('name', e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
                />
                {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-200">
                  Age <span className="text-rose-400">*</span>
                </label>
                <input
                  id="onboarding-age"
                  type="number"
                  min="1"
                  max="120"
                  placeholder="Enter age in years"
                  value={form.age}
                  onChange={(e) => update('age', e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
                />
                {errors.age && <p className="mt-1 text-xs text-rose-400">{errors.age}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-200">
                  Gender <span className="text-rose-400">*</span>
                </label>
                <select
                  id="onboarding-gender"
                  value={form.gender}
                  onChange={(e) => update('gender', e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
                >
                  <option value="" className="bg-slate-900">Select gender</option>
                  <option value="Male" className="bg-slate-900">Male</option>
                  <option value="Female" className="bg-slate-900">Female</option>
                  <option value="Non-binary" className="bg-slate-900">Non-binary</option>
                  <option value="Prefer not to say" className="bg-slate-900">Prefer not to say</option>
                </select>
                {errors.gender && <p className="mt-1 text-xs text-rose-400">{errors.gender}</p>}
              </div>

              {/* Two-column row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Hydration Goal */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-200">Daily Water Goal</label>
                  <input
                    id="onboarding-hydration"
                    type="number"
                    step="0.1"
                    min="0"
                    placeholder="e.g. 2.5"
                    value={form.hydrationGoal}
                    onChange={(e) => update('hydrationGoal', Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
                  />
                  <p className="mt-1 text-xs text-slate-400">Liters per day</p>
                </div>

                {/* Sleep Goal */}
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-200">Sleep Goal</label>
                  <input
                    id="onboarding-sleep"
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    placeholder="e.g. 8"
                    value={form.sleepGoal}
                    onChange={(e) => update('sleepGoal', Number(e.target.value))}
                    className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
                  />
                  <p className="mt-1 text-xs text-slate-400">Hours per night</p>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              id="onboarding-save"
              onClick={handleSave}
              disabled={saving}
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 py-3 text-base font-semibold text-white shadow-lg transition hover:shadow-cyan-500/25 hover:brightness-110 disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save & Continue'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default OnboardingModal
