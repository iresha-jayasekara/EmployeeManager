'use client'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'

export default function EmployeeError({ reset }: { reset: () => void }) {
  return (
    <Alert severity="error" action={<Button color="inherit" onClick={reset}>Try again</Button>}>
      The employee service is unavailable.
    </Alert>
  )
}
