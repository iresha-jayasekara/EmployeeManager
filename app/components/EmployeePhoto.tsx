import React from 'react'
import Avatar from '@mui/material/Avatar'

/** Employee photo, or their initials when there is none. */
export default function EmployeePhoto({ employee, height, width = '100%' }: {
  employee: Employee
  height: number
  width?: number | string
}) {
  const { first_name, last_name, photo } = employee
  return (
    <Avatar variant="square" src={photo || undefined} alt={`${first_name} ${last_name}`} sx={{ width, height }}>
      {first_name.charAt(0)}{last_name.charAt(0)}
    </Avatar>
  )
}
