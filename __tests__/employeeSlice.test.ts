import { createStore } from '@/store'
import { fetchEmployees, queryChanged } from '@/store/employeeSlice'
import { henri, lindsay, reply } from './testUtils'

test('query changes are merged into the current query', () => {
  const store = createStore()
  store.dispatch(queryChanged({ search: 'a' }))
  store.dispatch(queryChanged({ sortBy: 'email', order: 'asc' }))
  expect(store.getState().employees.query).toEqual({ search: 'a', sortBy: 'email', order: 'asc' })
})

test('a slow answer to an older search does not replace a newer one', async () => {
  let answerFirst = (_: Response) => {}
  global.fetch = jest
    .fn()
    .mockReturnValueOnce(new Promise<Response>((resolve) => { answerFirst = resolve }))
    .mockResolvedValueOnce(reply(200, [lindsay]))

  const store = createStore()
  const first = store.dispatch(fetchEmployees({ search: 'h' }))
  await store.dispatch(fetchEmployees({ search: 'l' }))
  answerFirst(reply(200, [henri]))
  await first
  expect(store.getState().employees.items).toEqual([lindsay])
})
