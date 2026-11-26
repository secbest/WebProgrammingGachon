export const MAJORS = [
  'Computer Engineering',
  'Software Engineering',
  'Information Technology',
  'Data Science',
  'Electrical Engineering',
  'Business Administration',
]
export const YEARS = ['1', '2', '3', '4']
export const BIO_MAX = 200
export const PHOTO_MAX_MB = 2

// Validates the whole profile; returns an object with one message per invalid field.
export function validateProfile(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.studentId.trim()) errors.studentId = 'Student ID is required.'
  else if (!/^\d{10}$/.test(values.studentId.trim())) errors.studentId = 'Student ID must be exactly 10 digits.'
  if (!values.major) errors.major = 'Please choose a major.'
  if (!values.year) errors.year = 'Please choose a year (1-4).'
  if (!values.bio.trim()) errors.bio = 'Bio is required.'
  else if (values.bio.length > BIO_MAX) errors.bio = `Bio must be at most ${BIO_MAX} characters.`
  if (!values.photo) errors.photo = 'Please upload a photo.'
  return errors
}

export function validatePhotoFile(file) {
  if (!file.type.startsWith('image/')) return 'The photo must be an image file.'
  if (file.size > PHOTO_MAX_MB * 1024 * 1024) return `The photo must be smaller than ${PHOTO_MAX_MB} MB.`
  return null
}

export const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
