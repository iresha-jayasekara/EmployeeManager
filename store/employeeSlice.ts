import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { loadFromBrowser, saveToBrowser } from '@/lib/browserStorage'
import { EmployeeApiError, employeeClient } from '@/lib/employeeClient'
import type { EmployeeQuery } from '@/lib/employeeQuery'
import type { EmployeeErrors, EmployeeInput } from '@/lib/validateEmployee'

const CACHE_KEY = 'employees'

export type ApiFailure = { message: string; errors?: EmployeeErrors }
type ThunkConfig = { rejectValue: ApiFailure }

type EmployeeState = {
  items: Employee[]
  query: EmployeeQuery
  loaded: boolean
  fromCache: boolean
  error: string | null
  latestRequest: string | null
}

const initialState: EmployeeState = {
  items: [],
  query: {},
  loaded: false,
  fromCache: false,
  error: null,
  latestRequest: null,
}

function toFailure(error: unknown): ApiFailure {
  if (error instanceof EmployeeApiError) return { message: error.message, errors: error.errors }
  return { message: 'Something went wrong. Please try again.' }
}

const isPlainList = (query: EmployeeQuery) => !query.search && !query.sortBy

/** Loads the list. The last full list is kept in the browser and shown if the API is down. */
export const fetchEmployees = createAsyncThunk<
  { items: Employee[]; fromCache: boolean },
  EmployeeQuery,
  ThunkConfig
>('employees/fetch', async (query, { rejectWithValue }) => {
  try {
    const items = await employeeClient.list(query)
    if (isPlainList(query)) saveToBrowser(CACHE_KEY, items)
    return { items, fromCache: false }
  } catch (error) {
    const cached = isPlainList(query) ? loadFromBrowser(CACHE_KEY) : null
    if (Array.isArray(cached)) return { items: cached, fromCache: true }
    return rejectWithValue(toFailure(error))
  }
})

export const addEmployee = createAsyncThunk<Employee, EmployeeInput, ThunkConfig>(
  'employees/add',
  (input, { rejectWithValue }) => employeeClient.create(input).catch((e) => rejectWithValue(toFailure(e))),
)

export const updateEmployee = createAsyncThunk<Employee, { id: string; input: EmployeeInput }, ThunkConfig>(
  'employees/update',
  ({ id, input }, { rejectWithValue }) =>
    employeeClient.update(id, input).catch((e) => rejectWithValue(toFailure(e))),
)

export const deleteEmployee = createAsyncThunk<void, string, ThunkConfig>(
  'employees/delete',
  (id, { rejectWithValue }) => employeeClient.remove(id).catch((e) => rejectWithValue(toFailure(e))),
)

const employeeSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    queryChanged(state, action: PayloadAction<EmployeeQuery>) {
      state.query = { ...state.query, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state, { meta }) => {
        state.latestRequest = meta.requestId
      })
      // Ignore answers to older searches that arrive late
      .addCase(fetchEmployees.fulfilled, (state, { payload, meta }) => {
        if (state.latestRequest !== meta.requestId) return
        state.items = payload.items
        state.fromCache = payload.fromCache
        state.loaded = true
        state.error = null
      })
      .addCase(fetchEmployees.rejected, (state, { payload, meta }) => {
        if (state.latestRequest !== meta.requestId) return
        state.error = payload?.message ?? 'Could not load employees'
      })
  },
})

export const { queryChanged } = employeeSlice.actions
export default employeeSlice.reducer
