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
