import express, { type ErrorRequestHandler } from 'express'
import { EMPLOYEE_COLUMNS, type EmployeeColumn, type EmployeeQuery } from '../lib/employeeQuery'
import { validateEmployee } from '../lib/validateEmployee'
import type { EmployeeRepository } from './employeeRepository'

class HttpError extends Error {
  constructor(public status: number, message: string, public errors?: Record<string, string>) {
    super(message)
  }
}

function parseId(value: unknown) {
  const id = Number(value)
  if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(id)) {
    throw new HttpError(400, 'Employee id must be a whole number')
  }
  return id
}

function parseEmployee(body: unknown) {
  const { values, errors, isValid } = validateEmployee((body ?? {}) as Record<string, unknown>)
  if (!isValid) throw new HttpError(400, 'Validation failed', errors)
  return values
}

function parseQuery(query: Record<string, unknown>): EmployeeQuery {
  const errors: Record<string, string> = {}
  const { search, searchBy, sortBy, order } = query
  const isColumn = (value: unknown) => EMPLOYEE_COLUMNS.includes(value as EmployeeColumn)
  const columns = EMPLOYEE_COLUMNS.join(', ')

  if (search !== undefined && typeof search !== 'string') errors.search = 'search must be a single value'
  if (searchBy !== undefined && !isColumn(searchBy)) errors.searchBy = `searchBy must be one of: ${columns}`
  if (sortBy !== undefined && !isColumn(sortBy)) errors.sortBy = `sortBy must be one of: ${columns}`
  if (order !== undefined && order !== 'asc' && order !== 'desc') errors.order = 'order must be asc or desc'
  if (Object.keys(errors).length > 0) throw new HttpError(400, 'Invalid query', errors)

  return { search: (search as string | undefined)?.trim(), searchBy, sortBy, order } as EmployeeQuery
}

const notFound = () => new HttpError(404, 'Employee not found')

export function createApp(employees: EmployeeRepository) {
  const app = express()
  app.disable('x-powered-by')
  app.use(express.json())

  app.get('/employee', (req, res) => {
    res.json(employees.findAll(parseQuery(req.query)))
  })

  app.get('/employee/:empId', (req, res) => {
    const employee = employees.findById(parseId(req.params.empId))
    if (!employee) throw notFound()
    res.json(employee)
  })

  app.post('/employee', (req, res) => {
    res.status(201).json(employees.create(parseEmployee(req.body)))
  })

  app.put('/employee/:empId', (req, res) => {
    const id = parseId(req.params.empId)
    const employee = employees.update(id, parseEmployee(req.body))
    if (!employee) throw notFound()
    res.json(employee)
  })

  app.delete('/employee/:empId', (req, res) => {
    if (!employees.remove(parseId(req.params.empId))) throw notFound()
    res.status(204).end()
  })

  app.use((_req, res) => {
    res.status(404).json({ message: 'Route not found' })
  })

  const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof HttpError) {
      res.status(error.status).json({ message: error.message, errors: error.errors })
    } else if (error?.expose && error.status >= 400 && error.status < 500) {
      // Raised by express.json(), e.g. for malformed JSON
      res.status(error.status).json({ message: 'Invalid request body' })
    } else {
      console.error(error)
      res.status(500).json({ message: 'Something went wrong' })
    }
  }
  app.use(handleError)

  return app
}
