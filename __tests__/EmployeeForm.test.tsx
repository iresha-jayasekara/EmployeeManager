import React from 'react'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeForm from '@/app/components/EmployeeForm'
import { lindsay, renderWithProviders, reply } from './testUtils'

const push = jest.fn()
jest.mock('next/navigation', () => ({ useRouter: () => ({ push, refresh: jest.fn() }) }))

const fetchMock = jest.fn()
beforeEach(() => {
  push.mockReset()
  fetchMock.mockReset()
  global.fetch = fetchMock
})

test('shows a message under each invalid field and sends nothing', async () => {
  renderWithProviders(<EmployeeForm />)
  await userEvent.click(screen.getByRole('button', { name: 'Add' }))

  expect(screen.getByLabelText('First Name')).toBeInvalid()
  expect(screen.getByLabelText('First Name')).toHaveAccessibleDescription('First name is required')
  expect(screen.getByLabelText('Phone')).toHaveAccessibleDescription('Phone number is required')
  expect(fetchMock).not.toHaveBeenCalled()

  await userEvent.type(screen.getByLabelText('First Name'), 'Lindsay')
  expect(screen.getByLabelText('First Name')).toBeValid()
})

test('adds an employee and returns to the list', async () => {
  fetchMock.mockResolvedValue(reply(201, lindsay))
  renderWithProviders(<EmployeeForm />)
  await userEvent.type(screen.getByLabelText('First Name'), 'Lindsay')
  await userEvent.type(screen.getByLabelText('Last Name'), 'Trantow')
  await userEvent.type(screen.getByLabelText('Email'), 'lindsay@example.com')
  await userEvent.type(screen.getByLabelText('Phone'), '0772222222')
  await userEvent.selectOptions(screen.getByLabelText('Gender'), 'F')
  await userEvent.click(screen.getByRole('button', { name: 'Add' }))

  await waitFor(() => expect(push).toHaveBeenCalledWith('/employee/list'))
  const [url, options] = fetchMock.mock.calls[0]
  expect([url, options.method]).toEqual(['/api/employee', 'POST'])
  expect(JSON.parse(options.body)).toEqual({
    first_name: 'Lindsay', last_name: 'Trantow', email: 'lindsay@example.com', number: '0772222222', gender: 'F',
  })
})

test('shows the current values and saves changes to that employee', async () => {
  fetchMock.mockResolvedValue(reply(200, lindsay))
  renderWithProviders(<EmployeeForm employee={lindsay} />)
  expect(screen.getByLabelText('Email')).toHaveValue('lindsay@example.com')
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))

  await waitFor(() => expect(push).toHaveBeenCalledWith('/employee/list'))
  expect(fetchMock.mock.calls[0][0]).toBe('/api/employee/2')
  expect(fetchMock.mock.calls[0][1].method).toBe('PUT')
})

test('shows errors from the API and stays on the page', async () => {
  fetchMock.mockResolvedValue(reply(400, { message: 'Validation failed', errors: { email: 'Rejected by API' } }))
  renderWithProviders(<EmployeeForm employee={lindsay} />)
  await userEvent.click(screen.getByRole('button', { name: 'Save' }))

  expect(await screen.findByText('Validation failed')).toBeInTheDocument()
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Rejected by API')
  expect(push).not.toHaveBeenCalled()
})
