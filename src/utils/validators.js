export const validateLogForm = (form) => {
  const errors = {}
  if (!form.symptoms.length && !form.customSymptom.trim()) errors.symptoms = 'Select at least one symptom.'
  if (!form.duration.trim()) errors.duration = 'Duration is required.'
  if (!form.timestamp) errors.timestamp = 'Date and time are required.'
  if (form.sleepHours < 0 || form.sleepHours > 24) errors.sleepHours = 'Sleep must be between 0 and 24.'
  if (form.waterIntake < 0) errors.waterIntake = 'Hydration cannot be negative.'
  return errors
}

export const validateProfile = (profile) => {
  const errors = {}
  if (!profile.name.trim()) errors.name = 'Name is required.'
  if (!profile.age || Number(profile.age) < 10) errors.age = 'Enter a valid age.'
  return errors
}
