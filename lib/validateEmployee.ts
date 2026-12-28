// Validation rules shared by the React form and the Express API

export type EmployeeInput = Pick<Employee, 'first_name' | 'last_name' | 'email' | 'number' | 'gender'>
export type EmployeeErrors = Partial<Record<keyof EmployeeInput, string>>

const LETTERS = /^[A-Za-z]+$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/
const LK_PHONE = /^(\+94|0)[1-9]\d{8}$/

function validateName(label: string, value: string) {
  if (!value) return `${label} is required`
  if (!LETTERS.test(value)) return `${label} can contain letters only`
  if (value.length < 6 || value.length > 10) return `${label} must be 6 to 10 characters long`
}

function validateEmail(value: string) {
  if (!value) return 'Email is required'
  if (value.length > 254 || !EMAIL.test(value)) return 'Enter a valid email address'
}

function validatePhone(value: string) {
  if (!value) return 'Phone number is required'
  if (!LK_PHONE.test(value)) return 'Enter a valid Sri Lankan number, e.g. +94771234567 or 0771234567'
}

/** Trims the known fields, drops unknown ones, and returns the messages for invalid fields. */
export function validateEmployee(input: Record<string, unknown>) {
  const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')
  const values: EmployeeInput = {
    first_name: text(input.first_name),
    last_name: text(input.last_name),
    email: text(input.email),
    number: text(input.number),
    gender: text(input.gender),
  }

  const checks: EmployeeErrors = {
    first_name: validateName('First name', values.first_name),
    last_name: validateName('Last name', values.last_name),
    email: validateEmail(values.email),
    number: validatePhone(values.number),
    gender: ['M', 'F'].includes(values.gender) ? undefined : 'Gender must be M or F',
  }

  const errors: EmployeeErrors = {}
  for (const field of Object.keys(checks) as (keyof EmployeeInput)[]) {
    if (checks[field]) errors[field] = checks[field]
  }
  return { values, errors, isValid: Object.keys(errors).length === 0 }
}
