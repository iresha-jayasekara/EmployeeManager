import React from 'react'
import Link from 'next/link'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import EmployeePhoto from './EmployeePhoto'

export type EmployeeViewProps = {
  employees: Employee[]
  onDelete: (employee: Employee) => void
}

const roundButton = (color: string) => ({
  bgcolor: `${color}.main`,
  color: 'common.white',
  '&:hover': { bgcolor: `${color}.dark` },
})

function EmployeeCard({ employee, onDelete }: { employee: Employee } & Pick<EmployeeViewProps, 'onDelete'>) {
  const name = `${employee.first_name} ${employee.last_name}`
  return (
    <Paper component="li" elevation={2} sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <EmployeePhoto employee={employee} height={180} />
      <Box sx={{ padding: 1.5, flexGrow: 1, overflowWrap: 'anywhere' }}>
        <Typography fontWeight="bold">{name}</Typography>
        <Typography variant="body2">{employee.email}</Typography>
        <Typography variant="body2">{employee.number}</Typography>
        <Typography variant="body2">{employee.gender === 'M' ? 'Male' : 'Female'}</Typography>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, padding: 1 }}>
        <IconButton size="small" aria-label={`Delete ${name}`} onClick={() => onDelete(employee)} sx={roundButton('error')}>
          <DeleteIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" aria-label={`Edit ${name}`} component={Link} href={`/employee/edit/${employee.id}`} sx={roundButton('success')}>
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>
    </Paper>
  )
}

export default function EmployeeGrid({ employees, onDelete }: EmployeeViewProps) {
  return (
    <Box
      component="ul"
      aria-label="Employees"
      sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2, padding: 0, margin: 0 }}
    >
      {employees.map((employee) => (
        <EmployeeCard key={employee.id} employee={employee} onDelete={onDelete} />
      ))}
    </Box>
  )
}
