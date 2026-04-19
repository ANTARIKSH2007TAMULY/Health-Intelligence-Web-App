export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

export const getInitials = (name = 'User') =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export const safeAverage = (values = []) => {
  if (!values.length) return 0
  return values.reduce((acc, cur) => acc + Number(cur || 0), 0) / values.length
}
