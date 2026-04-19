import { useEffect, useState } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from '../../services/firebase'
import useAuth from '../../hooks/useAuth'
import { validateProfile } from '../../utils/validators'
import toast from 'react-hot-toast'

const GENDER_OPTIONS = ['Male', 'Female', 'Non-binary', 'Prefer not to say']

const ProfilePage = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState({
    name: '',
    age: '',
    gender: '',
    sleepGoal: 8,
    hydrationGoal: 2.5,
    activityGoal: 30,
    stressBaseline: 5,
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const load = async () => {
      const snap = await getDoc(doc(db, 'users', user.uid))
      if (snap.exists()) setProfile((prev) => ({ ...prev, ...snap.data() }))
    }
    load()
  }, [user.uid])

  const save = async () => {
    const nextErrors = validateProfile(profile)
    if (Object.keys(nextErrors).length) return setErrors(nextErrors)
    await setDoc(doc(db, 'users', user.uid), { ...profile, email: user.email }, { merge: true })
    toast.success('Profile saved successfully')
  }

  const update = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      const copy = { ...prev }
      delete copy[key]
      return copy
    })
  }

  return (
    <div className="glass-card mx-auto max-w-3xl p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Profile &amp; Goals</h1>
        <p className="mt-1 text-sm text-slate-300">Manage your personal details and wellness targets to personalize your dashboard.</p>
      </div>

      {/* Personal Information */}
      <div className="mb-8">
        <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-semibold text-cyan-400">Personal Information</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Name */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Name <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={profile.name}
              onChange={(e) => update('name', e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            />
            <p className="mt-1 text-xs text-slate-400">Your display name across the platform</p>
            {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
          </div>

          {/* Age */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Age <span className="text-rose-400">*</span>
            </label>
            <input
              type="number"
              min="1"
              max="120"
              placeholder="Enter age in years"
              value={profile.age}
              onChange={(e) => update('age', e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            />
            <p className="mt-1 text-xs text-slate-400">Used for age-specific health insights</p>
            {errors.age && <p className="mt-1 text-xs text-rose-400">{errors.age}</p>}
          </div>

          {/* Gender */}
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-200">
              Gender <span className="text-rose-400">*</span>
            </label>
            <select
              value={profile.gender}
              onChange={(e) => update('gender', e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            >
              <option value="" className="bg-slate-900">Select gender</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g} value={g} className="bg-slate-900">{g}</option>
              ))}
            </select>
            <p className="mt-1 text-xs text-slate-400">Helps tailor wellness recommendations</p>
          </div>
        </div>
      </div>

      {/* Wellness Goals */}
      <div className="mb-8">
        <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-semibold text-cyan-400">Wellness Goals</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {/* Hydration Goal */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Daily Water Goal</label>
            <input
              type="number"
              step="0.1"
              min="0"
              placeholder="e.g. 2.5"
              value={profile.hydrationGoal}
              onChange={(e) => update('hydrationGoal', Number(e.target.value))}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            />
            <p className="mt-1 text-xs text-slate-400">Liters per day (recommended: 2–3 L)</p>
          </div>

          {/* Sleep Goal */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Sleep Goal</label>
            <input
              type="number"
              step="0.5"
              min="0"
              max="24"
              placeholder="e.g. 8"
              value={profile.sleepGoal}
              onChange={(e) => update('sleepGoal', Number(e.target.value))}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            />
            <p className="mt-1 text-xs text-slate-400">Hours per night (recommended: 7–9 hrs)</p>
          </div>

          {/* Activity Goal */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Activity Goal</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 30"
              value={profile.activityGoal}
              onChange={(e) => update('activityGoal', Number(e.target.value))}
              className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40"
            />
            <p className="mt-1 text-xs text-slate-400">Minutes of exercise per day</p>
          </div>

          {/* Stress Threshold */}
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-200">Stress Threshold</label>
            <input
              type="range"
              min="1"
              max="10"
              value={profile.stressBaseline}
              onChange={(e) => update('stressBaseline', Number(e.target.value))}
              className="mt-2 w-full accent-cyan-500"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>1 – Low</span>
              <span className="font-medium text-white">{profile.stressBaseline}</span>
              <span>10 – High</span>
            </div>
            <p className="mt-1 text-xs text-slate-400">Alert threshold for stress-related insights</p>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={save}
        className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-violet-500 py-3 text-base font-semibold text-white shadow-lg transition hover:shadow-cyan-500/25 hover:brightness-110"
      >
        Save Profile
      </button>
    </div>
  )
}

export default ProfilePage
