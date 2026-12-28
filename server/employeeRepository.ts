import type { DatabaseSync } from 'node:sqlite'
import type { EmployeeInput } from '../lib/validateEmployee'
import type { EmployeeColumn, EmployeeQuery } from '../lib/employeeQuery'

// Ids are numbers in SQLite and strings everywhere else in the app
const SELECT = 'SELECT CAST(id AS TEXT) AS id, first_name, last_name, email, number, gender, photo FROM employees'

const contains = (expression: string) => `instr(lower(${expression}), lower(?)) > 0`

// Column names cannot be bound as parameters, so only these fixed expressions reach the SQL
const SEARCH: Record<EmployeeColumn, string> = {
  first_name: contains('first_name'),
  last_name: contains('last_name'),
  email: contains('email'),
  number: contains('number'),
  // "m", "male", "f" and "female" all work; a plain "contains" would find "male" in "female"
  gender: `instr(CASE gender WHEN 'M' THEN 'male' ELSE 'female' END, lower(?)) = 1`,
}
const SEARCH_ALL = contains(`first_name || ' ' || last_name || char(10) || email || char(10) || number`)

export function createEmployeeRepository(db: DatabaseSync) {
  const findById = (id: number) => db.prepare(`${SELECT} WHERE employees.id = ?`).get(id) as Employee | undefined

  return {
    findById,

    findAll({ search, searchBy, sortBy, order }: EmployeeQuery = {}) {
      const where = search ? ` WHERE ${searchBy ? SEARCH[searchBy] : SEARCH_ALL}` : ''
      const direction = order === 'desc' ? 'DESC' : 'ASC'
      const orderBy = sortBy ? `${sortBy} COLLATE NOCASE ${direction}, employees.id` : 'employees.id'
      return db.prepare(`${SELECT}${where} ORDER BY ${orderBy}`).all(...(search ? [search] : [])) as Employee[]
    },

    create(e: EmployeeInput) {
      const { lastInsertRowid } = db
        .prepare('INSERT INTO employees (first_name, last_name, email, number, gender) VALUES (?, ?, ?, ?, ?)')
        .run(e.first_name, e.last_name, e.email, e.number, e.gender)
      return findById(Number(lastInsertRowid))!
    },

    update(id: number, e: EmployeeInput) {
      db.prepare('UPDATE employees SET first_name = ?, last_name = ?, email = ?, number = ?, gender = ? WHERE id = ?')
        .run(e.first_name, e.last_name, e.email, e.number, e.gender, id)
      return findById(id)
    },

    remove(id: number) {
      return Number(db.prepare('DELETE FROM employees WHERE id = ?').run(id).changes) > 0
    },
  }
}

export type EmployeeRepository = ReturnType<typeof createEmployeeRepository>
