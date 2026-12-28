import type { EmployeeQuery } from './employeeQuery'
import type { EmployeeErrors, EmployeeInput } from './validateEmployee'

const BASE = '/api/employee'

export class EmployeeApiError extends Error {
  constructor(message: string, public status: number, public errors?: EmployeeErrors) {
    super(message)
  }
}

async function request<T>(path = '', method = 'GET', body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${BASE}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new EmployeeApiError('Could not reach the server. Please try again.', 0)
  }
  if (!res.ok) {
    const details = await res.json().catch(() => ({}))
    throw new EmployeeApiError(
      details.message ?? 'The employee service is unavailable. Please try again.',
      res.status,
      details.errors,
    )
  }
  return res.status === 204 ? (undefined as T) : res.json()
}

export const employeeClient = {
  list(query: EmployeeQuery = {}) {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) if (value) params.set(key, value)
    const text = params.toString()
    return request<Employee[]>(text && `?${text}`)
  },
  create: (input: EmployeeInput) => request<Employee>('', 'POST', input),
  update: (id: string, input: EmployeeInput) => request<Employee>(`/${encodeURIComponent(id)}`, 'PUT', input),
  remove: (id: string) => request<void>(`/${encodeURIComponent(id)}`, 'DELETE'),
}
