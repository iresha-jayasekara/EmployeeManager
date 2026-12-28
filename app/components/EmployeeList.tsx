'use client'
import React, { useCallback, useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import GridViewIcon from '@mui/icons-material/GridView'
import ViewListIcon from '@mui/icons-material/ViewList'
import ButtonComponent from '@/app/components/Button'
import ConfirmDialog from '@/app/components/ConfirmDialog'
import EmployeeGrid from '@/app/components/EmployeeGrid'
import EmployeeSearch from '@/app/components/EmployeeSearch'
import EmployeeTable from '@/app/components/EmployeeTable'
import { useViewMode } from '@/app/context/ViewModeContext'
import type { EmployeeColumn, EmployeeQuery } from '@/lib/employeeQuery'
import { useAppDispatch, useAppSelector } from '@/store'
import { deleteEmployee, fetchEmployees, queryChanged } from '@/store/employeeSlice'

/** `initialEmployees` is rendered on the server; the Redux store takes over once it has loaded. */
export default function EmployeeList({ initialEmployees }: { initialEmployees: Employee[] }) {
  const dispatch = useAppDispatch()
  const { items, query, loaded, fromCache, error } = useAppSelector((state) => state.employees)
  const { viewMode, toggleViewMode } = useViewMode()
  const [toDelete, setToDelete] = useState<Employee | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const employees = loaded ? items : initialEmployees

  useEffect(() => {
    dispatch(fetchEmployees(query))
  }, [dispatch, query])

  const changeQuery = useCallback((change: EmployeeQuery) => dispatch(queryChanged(change)), [dispatch])

  const sort = (column: EmployeeColumn) => {
    const descending = query.sortBy === column && query.order === 'asc'
    changeQuery({ sortBy: column, order: descending ? 'desc' : 'asc' })
  }

  const closeDialog = () => {
    setToDelete(null)
    setDeleteError(null)
  }

  const confirmDelete = async () => {
    if (!toDelete) return
    setDeleting(true)
    const result = await dispatch(deleteEmployee(toDelete.id))
    setDeleting(false)
    if (deleteEmployee.rejected.match(result)) {
      setDeleteError(result.payload?.message ?? 'Could not delete the employee')
      return
    }
    closeDialog()
    dispatch(fetchEmployees(query))
  }

  return (
    <Container maxWidth="lg" sx={{ paddingY: 3 }}>
      <Stack direction="row" flexWrap="wrap" alignItems="center" justifyContent="flex-end" gap={2} sx={{ marginBottom: 3 }}>
        <EmployeeSearch query={query} onChange={changeQuery} />
        <ButtonComponent url="/employee/add" text="Add Employee" />
        <IconButton
          aria-label={viewMode === 'grid' ? 'Switch to table view' : 'Switch to grid view'}
          onClick={toggleViewMode}
          sx={{ bgcolor: 'primary.main', color: 'common.white', '&:hover': { bgcolor: 'primary.dark' } }}
        >
          {viewMode === 'grid' ? <ViewListIcon /> : <GridViewIcon />}
        </IconButton>
      </Stack>

      {error && <Alert severity="error" sx={{ marginBottom: 2 }}>{error}</Alert>}
      {fromCache && (
        <Alert severity="warning" sx={{ marginBottom: 2 }}>
          The employee service is unavailable. Showing the last list saved in this browser.
        </Alert>
      )}

      {viewMode === 'grid' ? (
        <EmployeeGrid employees={employees} onDelete={setToDelete} />
      ) : (
        <EmployeeTable employees={employees} onDelete={setToDelete} sortBy={query.sortBy} order={query.order} onSort={sort} />
      )}
      {loaded && !error && employees.length === 0 && (
        <Typography align="center" sx={{ padding: 4 }}>No employees found</Typography>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Delete employee"
          message={`Delete ${toDelete.first_name} ${toDelete.last_name}? This cannot be undone.`}
          confirmText="Delete"
          busy={deleting}
          error={deleteError}
          onConfirm={confirmDelete}
          onCancel={closeDialog}
        />
      )}
    </Container>
  )
}
