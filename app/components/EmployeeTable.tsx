import React from 'react'
import Link from 'next/link'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import DeleteIcon from '@mui/icons-material/Delete'
import { COLUMN_LABELS, EMPLOYEE_COLUMNS, type EmployeeColumn, type EmployeeQuery } from '@/lib/employeeQuery'
import type { EmployeeViewProps } from './EmployeeGrid'
import EmployeePhoto from './EmployeePhoto'

type EmployeeTableProps = EmployeeViewProps & Pick<EmployeeQuery, 'sortBy' | 'order'> & {
  onSort: (column: EmployeeColumn) => void
}

const headerRow = {
  bgcolor: '#558b2f',
  '& .MuiTableCell-root, & .MuiTableSortLabel-root, & .MuiTableSortLabel-icon': {
    color: '#fff !important',
    fontWeight: 'bold',
  },
}

export default function EmployeeTable({ employees, onDelete, sortBy, order = 'asc', onSort }: EmployeeTableProps) {
  return (
    <TableContainer component={Paper}>
      <Table aria-label="Employees" size="small">
        <TableHead>
          <TableRow sx={headerRow}>
            <TableCell>Image</TableCell>
            {EMPLOYEE_COLUMNS.map((column) => (
              <TableCell key={column} sortDirection={sortBy === column ? order : false}>
                <TableSortLabel active={sortBy === column} direction={sortBy === column ? order : 'asc'} onClick={() => onSort(column)}>
                  {COLUMN_LABELS[column]}
                </TableSortLabel>
              </TableCell>
            ))}
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((employee) => {
            const name = `${employee.first_name} ${employee.last_name}`
            return (
              <TableRow key={employee.id} hover>
                <TableCell><EmployeePhoto employee={employee} width={48} height={48} /></TableCell>
                <TableCell>{employee.first_name}</TableCell>
                <TableCell>{employee.last_name}</TableCell>
                <TableCell>{employee.email}</TableCell>
                <TableCell>{employee.number}</TableCell>
                <TableCell>{employee.gender === 'M' ? 'Male' : 'Female'}</TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <Button component={Link} href={`/employee/edit/${employee.id}`} aria-label={`Edit ${name}`} size="small" variant="contained" color="inherit">
                    Edit
                  </Button>
                  <IconButton aria-label={`Delete ${name}`} color="error" onClick={() => onDelete(employee)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
