import React from 'react'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EmployeeList from '@/app/components/EmployeeList'
import { henri, lindsay, renderWithProviders, reply } from './testUtils'

let stored: Employee[]
const fetchMock = jest.fn()

beforeEach(() => {
  window.localStorage.clear()
  stored = [henri, lindsay]
  fetchMock.mockReset()
  fetchMock.mockImplementation(async (url: string, options?: RequestInit) => {
    if (options?.method === 'DELETE') {
      stored = stored.filter((e) => !url.endsWith(`/${e.id}`))
      return reply(204)
    }
    const search = new URLSearchParams(url.split('?')[1]).get('search') ?? ''
    return reply(200, stored.filter((e) => e.first_name.toLowerCase().includes(search)))
  })
  global.fetch = fetchMock
})

const requestedUrls = () => fetchMock.mock.calls.map(([url]) => url)

test('switches between grid and table and remembers the choice', async () => {
  const { unmount } = renderWithProviders(<EmployeeList initialEmployees={[henri, lindsay]} />)
  expect(screen.getByRole('list', { name: 'Employees' })).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Switch to table view' }))
  expect(screen.getByRole('table', { name: 'Employees' })).toBeInTheDocument()

  unmount()
  renderWithProviders(<EmployeeList initialEmployees={[henri, lindsay]} />)
  expect(await screen.findByRole('table', { name: 'Employees' })).toBeInTheDocument()
})

test('sorts through the API when a column header is clicked', async () => {
  renderWithProviders(<EmployeeList initialEmployees={[henri, lindsay]} />)
  await userEvent.click(screen.getByRole('button', { name: 'Switch to table view' }))
  await userEvent.click(screen.getByRole('button', { name: 'Email' }))
  await waitFor(() => expect(requestedUrls()).toContain('/api/employee?sortBy=email&order=asc'))
  await userEvent.click(screen.getByRole('button', { name: 'Email' }))
  await waitFor(() => expect(requestedUrls()).toContain('/api/employee?sortBy=email&order=desc'))
})

test('searches through the API', async () => {
  renderWithProviders(<EmployeeList initialEmployees={[henri, lindsay]} />)
  await userEvent.type(screen.getByLabelText('Search'), 'lind')
  await waitFor(() => expect(screen.queryByText('Henri Rodriguez')).not.toBeInTheDocument())
  expect(screen.getByText('Lindsay Trantow')).toBeInTheDocument()
  expect(requestedUrls()).toContain('/api/employee?search=lind')
})

test('deletes only after confirmation, then refreshes the list', async () => {
  renderWithProviders(<EmployeeList initialEmployees={[henri, lindsay]} />)
  await userEvent.click(screen.getByRole('button', { name: 'Delete Henri Rodriguez' }))
  await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Cancel' }))
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  expect(stored).toHaveLength(2)

  await userEvent.click(screen.getByRole('button', { name: 'Delete Henri Rodriguez' }))
  await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }))
  await waitFor(() => expect(screen.queryByText('Henri Rodriguez')).not.toBeInTheDocument())
  expect(stored).toEqual([lindsay])
})

test('links each employee to the edit page', () => {
  renderWithProviders(<EmployeeList initialEmployees={[henri]} />)
  expect(screen.getByRole('link', { name: 'Edit Henri Rodriguez' })).toHaveAttribute('href', '/employee/edit/1')
})

test('shows the list saved in the browser when the API is down', async () => {
  window.localStorage.setItem('employee-manager:employees', JSON.stringify([lindsay]))
  fetchMock.mockRejectedValue(new TypeError('Failed to fetch'))
  renderWithProviders(<EmployeeList initialEmployees={[]} />)
  expect(await screen.findByText('Lindsay Trantow')).toBeInTheDocument()
  expect(screen.getByText(/Showing the last list saved/)).toBeInTheDocument()
})
