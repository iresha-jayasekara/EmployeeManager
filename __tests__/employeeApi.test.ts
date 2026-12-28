/** @jest-environment node */
import fs from 'fs'
import os from 'os'
import path from 'path'
import request from 'supertest'
import { createApp } from '@/server/app'
import { openDatabase } from '@/server/database'
import { createEmployeeRepository } from '@/server/employeeRepository'

const seed = [
  { first_name: 'Henri', last_name: 'Rodriguez', email: 'henri@example.com', number: '+94771111111', gender: 'M', photo: 'henri.jpg' },
  { first_name: 'Lindsay', last_name: 'Herman', email: 'lindsay@example.com', number: '+94772222222', gender: 'F', photo: '' },
  { first_name: 'gerda', last_name: 'Trantow', email: 'gerda@example.org', number: '+94773333333', gender: 'F', photo: '' },
]
const valid = { first_name: 'Kenyon', last_name: 'Russell', email: 'kenyon@example.com', number: '0774444444', gender: 'M' }

let db: ReturnType<typeof openDatabase>
let api: ReturnType<typeof request>

beforeEach(() => {
  db = openDatabase(':memory:', seed)
  api = request(createApp(createEmployeeRepository(db)))
})
afterEach(() => db.close())

const names = async (query: Record<string, string>) => {
  const res = await api.get('/employee').query(query).expect(200)
  return res.body.map((e: Employee) => e.first_name)
}

describe('GET /employee', () => {
  test('lists all employees with string ids', async () => {
    const res = await api.get('/employee').expect(200)
    expect(res.body).toHaveLength(3)
    expect(res.body[0]).toEqual({ id: '1', ...seed[0] })
  })

  test('searches all columns, including the full name', async () => {
    expect(await names({ search: 'EXAMPLE.ORG' })).toEqual(['gerda'])
    expect(await names({ search: 'henri rod' })).toEqual(['Henri'])
  })

  test('searches a single column', async () => {
    expect(await names({ search: 'her', searchBy: 'last_name' })).toEqual(['Lindsay'])
    expect(await names({ search: 'her', searchBy: 'email' })).toEqual([])
    expect(await names({ search: 'male', searchBy: 'gender' })).toEqual(['Henri'])
    expect(await names({ search: 'f', searchBy: 'gender' })).toEqual(['Lindsay', 'gerda'])
  })

  test('treats special characters as plain text', async () => {
    expect(await names({ search: '%' })).toEqual([])
    expect(await names({ search: "' OR 1=1 --" })).toEqual([])
  })

  test('sorts without regard to upper and lower case', async () => {
    expect(await names({ sortBy: 'first_name' })).toEqual(['gerda', 'Henri', 'Lindsay'])
    expect(await names({ sortBy: 'first_name', order: 'desc' })).toEqual(['Lindsay', 'Henri', 'gerda'])
  })

  test('rejects unknown columns and directions', async () => {
    const res = await api.get('/employee').query({ sortBy: 'id; DROP TABLE employees', searchBy: 'x', order: 'up' }).expect(400)
    expect(Object.keys(res.body.errors)).toEqual(['searchBy', 'sortBy', 'order'])
  })
})

describe('GET /employee/:empId', () => {
  test('returns one employee', async () => {
    expect((await api.get('/employee/2').expect(200)).body.first_name).toBe('Lindsay')
  })
  test('answers 404 for an unknown id and 400 for an invalid one', async () => {
    await api.get('/employee/99').expect(404)
    await api.get('/employee/abc').expect(400)
  })
})

describe('POST /employee', () => {
  test('adds an employee', async () => {
    const res = await api.post('/employee').send(valid).expect(201)
    expect(res.body).toEqual({ id: '4', photo: '', ...valid })
    expect(await names({})).toHaveLength(4)
  })
  test('rejects invalid fields and stores nothing', async () => {
    const res = await api.post('/employee').send({ ...valid, first_name: 'Al', number: '123' }).expect(400)
    expect(Object.keys(res.body.errors)).toEqual(['first_name', 'number'])
    expect(await names({})).toHaveLength(3)
  })
  test('rejects a missing or malformed body', async () => {
    await api.post('/employee').expect(400)
    await api.post('/employee').set('Content-Type', 'application/json').send('{oops').expect(400)
  })
})

describe('PUT /employee/:empId', () => {
  test('updates only that employee and keeps the photo', async () => {
    const res = await api.put('/employee/1').send(valid).expect(200)
    expect(res.body).toEqual({ id: '1', photo: 'henri.jpg', ...valid })
    expect(await names({})).toEqual(['Kenyon', 'Lindsay', 'gerda'])
  })
  test('answers 400 for invalid fields and 404 for an unknown id', async () => {
    await api.put('/employee/1').send({ ...valid, email: 'x' }).expect(400)
    await api.put('/employee/99').send(valid).expect(404)
  })
})

describe('DELETE /employee/:empId', () => {
  test('removes only that employee', async () => {
    await api.delete('/employee/2').expect(204)
    expect(await names({})).toEqual(['Henri', 'gerda'])
  })
  test('answers 404 for an unknown id', async () => {
    await api.delete('/employee/99').expect(404)
  })
})

test('the seed data is loaded only once, even after every employee is deleted', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'employees-'))
  const file = path.join(folder, 'test.db')
  const first = openDatabase(file, seed)
  first.exec('DELETE FROM employees')
  first.close()
  const second = openDatabase(file, seed)
  expect(createEmployeeRepository(second).findAll()).toEqual([])
  second.close()
  fs.rmSync(folder, { recursive: true })
})
