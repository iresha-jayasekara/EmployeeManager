import fs from 'fs'
import path from 'path'
import { DatabaseSync } from 'node:sqlite'

type SeedEmployee = Omit<Employee, 'id'>

const SCHEMA_VERSION = 1

/** Opens the database. The table is created and seeded only the first time. */
export function openDatabase(file: string, seed: SeedEmployee[] = []) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true })
  const db = new DatabaseSync(file)

  const { user_version } = db.prepare('PRAGMA user_version').get() as { user_version: number }
  if (user_version >= SCHEMA_VERSION) return db

  db.exec('BEGIN')
  try {
    db.exec(`
      CREATE TABLE employees (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name  TEXT NOT NULL,
        email      TEXT NOT NULL,
        number     TEXT NOT NULL,
        gender     TEXT NOT NULL CHECK (gender IN ('M', 'F')),
        photo      TEXT NOT NULL DEFAULT ''
      )
    `)
    const insert = db.prepare(
      'INSERT INTO employees (first_name, last_name, email, number, gender, photo) VALUES (?, ?, ?, ?, ?, ?)',
    )
    seed.forEach((e) => insert.run(e.first_name, e.last_name, e.email, e.number, e.gender, e.photo ?? ''))
    db.exec(`PRAGMA user_version = ${SCHEMA_VERSION}`)
    db.exec('COMMIT')
  } catch (error) {
    db.exec('ROLLBACK')
    throw error
  }
  return db
}
