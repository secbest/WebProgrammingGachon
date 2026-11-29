export const ROLES = ['Student', 'TA', 'Instructor']
export const STEPS = ['Personal info', 'Account setup', 'Preferences']
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// One validator per step. Each returns { field: message } for the invalid fields, so an empty object means "valid".
const validators = [
  (v) => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Name is required (at least 2 characters).'
    if (!EMAIL_REGEX.test(v.email.trim())) e.email = 'Enter a valid email address.'
    return e
  },
  (v) => {
    const e = {}
    if (v.username.length < 3) e.username = 'Username must be at least 3 characters.'
    else if (/\s/.test(v.username)) e.username = 'Username cannot contain spaces.'
    if (v.password.length < 8) e.password = 'Password must be at least 8 characters.'
    if (!v.confirmPassword) e.confirmPassword = 'Please confirm your password.'
    else if (v.confirmPassword !== v.password) e.confirmPassword = 'Passwords do not match.'
    return e
  },
  (v) => {
    const e = {}
    if (!ROLES.includes(v.role)) e.role = 'Please choose a role.'
    return e
  },
]

export const validateStep = (step, values) => validators[step](values)

// First step (0-based) that is still invalid, or -1 when the whole form is valid.
export function firstInvalidStep(values) {
  for (let i = 0; i < STEPS.length; i++) {
    if (Object.keys(validateStep(i, values)).length > 0) return i
  }
  return -1
}

// Simple password strength: one point each for length 8, length 12, mixed case, a digit and a symbol.
export function passwordStrength(password) {
  if (!password) return { score: 0, label: '' }
  const points = [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length
  const score = Math.min(4, Math.max(1, points - (password.length < 8 ? 1 : 0)))
  return { score, label: ['', 'Weak', 'Fair', 'Good', 'Strong'][score] }
}
