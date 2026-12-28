import fs from 'fs'
import path from 'path'
import { createApp } from './app'
import { openDatabase } from './database'
import { createEmployeeRepository } from './employeeRepository'

const PORT = Number(process.env.EMPLOYEE_API_PORT ?? 4000)
const DB_FILE = process.env.EMPLOYEE_DB_FILE ?? path.join(process.cwd(), 'server/data/employees.db')
const SEED_FILE = path.join(process.cwd(), 'app/data/employees.json')

const db = openDatabase(DB_FILE, JSON.parse(fs.readFileSync(SEED_FILE, 'utf8')))

// Local only: the API has no authentication, so it is not exposed to the network
createApp(createEmployeeRepository(db)).listen(PORT, '127.0.0.1', (error?: unknown) => {
  if (error) throw error
  console.log(`Employee API ready on http://127.0.0.1:${PORT}/employee`)
})
