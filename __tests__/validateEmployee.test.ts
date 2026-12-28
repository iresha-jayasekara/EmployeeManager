import { validateEmployee } from '@/lib/validateEmployee'

const valid = { first_name: 'Lindsay', last_name: 'Trantow', email: 'lindsay@example.com', number: '+94771234567', gender: 'F' }
const errorsFor = (change: Record<string, unknown>) => validateEmployee({ ...valid, ...change }).errors

test('accepts a valid employee, trims it and drops unknown fields', () => {
  expect(validateEmployee({ ...valid, first_name: ' Lindsay ', id: '9' })).toEqual({ values: valid, errors: {}, isValid: true })
})

test('reports every missing field', () => {
  expect(Object.keys(validateEmployee({}).errors)).toEqual(['first_name', 'last_name', 'email', 'number', 'gender'])
})

test.each([
  ['Abcde', '6 to 10'],
  ['Abcdefghijk', '6 to 10'],
  ['Lind5ay', 'letters only'],
  ['', 'required'],
  [null, 'required'],
])('rejects the name %p', (name, message) => {
  expect(errorsFor({ first_name: name }).first_name).toContain(message)
  expect(errorsFor({ last_name: name }).last_name).toContain(message)
})

test.each(['Abcdef', 'Abcdefghij'])('accepts the name %p at the length limits', (name) => {
  expect(errorsFor({ first_name: name, last_name: name })).toEqual({})
})

test.each(['plain', 'a@b', 'a b@c.com', 'a@b.c', '@b.com'])('rejects the email %p', (email) => {
  expect(errorsFor({ email }).email).toBeDefined()
})

test.each(['0771234567', '+94771234567', '0112345678'])('accepts the phone number %p', (number) => {
  expect(errorsFor({ number })).toEqual({})
})

test.each(['771234567', '+9477123456', '+947712345678', '+61412345678', '0071234567', 'abc'])('rejects the phone number %p', (number) => {
  expect(errorsFor({ number }).number).toBeDefined()
})

test('rejects an unknown gender', () => {
  expect(errorsFor({ gender: 'X' }).gender).toBeDefined()
})
