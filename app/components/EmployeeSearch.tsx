import React, { useEffect, useState } from 'react'
import MenuItem from '@mui/material/MenuItem'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { COLUMN_LABELS, EMPLOYEE_COLUMNS, type EmployeeColumn, type EmployeeQuery } from '@/lib/employeeQuery'

const DEBOUNCE_MS = 300

type EmployeeSearchProps = {
  query: EmployeeQuery
  onChange: (query: EmployeeQuery) => void
}

export default function EmployeeSearch({ query, onChange }: EmployeeSearchProps) {
  const [text, setText] = useState(query.search ?? '')

  // Wait for a pause in typing before asking the API
  useEffect(() => {
    if (text === (query.search ?? '')) return
    const timer = setTimeout(() => onChange({ search: text }), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [text, query.search, onChange])

  return (
    <Stack direction="row" spacing={1} sx={{ flexGrow: 1 }}>
      <TextField label="Search" type="search" size="small" value={text} onChange={(e) => setText(e.target.value)} />
      <TextField
        select
        id="search-by"
        label="Search in"
        size="small"
        sx={{ minWidth: 140 }}
        value={query.searchBy ?? 'all'}
        onChange={(e) => onChange({ searchBy: e.target.value === 'all' ? undefined : (e.target.value as EmployeeColumn) })}
      >
        <MenuItem value="all">All columns</MenuItem>
        {EMPLOYEE_COLUMNS.map((column) => (
          <MenuItem key={column} value={column}>{COLUMN_LABELS[column]}</MenuItem>
        ))}
      </TextField>
    </Stack>
  )
}
