'use client'
import React, { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import ButtonComponent from '@/app/components/Button'
import Input from '@/app/components/Input'
import Label from '@/app/components/Label'
import { COLUMN_LABELS, EMPLOYEE_COLUMNS, type EmployeeColumn } from '@/lib/employeeQuery'
import { validateEmployee, type EmployeeErrors, type EmployeeInput } from '@/lib/validateEmployee'
import { useAppDispatch } from '@/store'
import { addEmployee, updateEmployee } from '@/store/employeeSlice'

const EMPTY: EmployeeInput = { first_name: '', last_name: '', email: '', number: '', gender: 'M' }

/** Adds a new employee, or edits the one passed in. */
export default function EmployeeForm({ employee }: { employee?: Employee }) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [values, setValues] = useState<EmployeeInput>(employee ?? EMPTY)
  const [errors, setErrors] = useState<EmployeeErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const change = (field: EmployeeColumn, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (submitted) setErrors(validateEmployee(next).errors)
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    const result = validateEmployee(values)
    setSubmitted(true)
    setErrors(result.errors)
    setSaveError(null)
    if (!result.isValid) return

    setSaving(true)
    const action = employee
      ? await dispatch(updateEmployee({ id: employee.id, input: result.values }))
      : await dispatch(addEmployee(result.values))

    if (action.meta.requestStatus === 'rejected') {
      const failure = action.payload as { message: string; errors?: EmployeeErrors } | undefined
      setErrors(failure?.errors ?? {})
      setSaveError(failure?.message ?? 'Could not save the employee')
      setSaving(false)
      return
    }
    router.push('/employee/list')
    router.refresh() // drop cached pages that still show the old data
  }

  return (
    <Container maxWidth="sm" sx={{ paddingY: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 2 }}>
        <ButtonComponent url="/employee/list" text="List View" />
      </Box>
      <Paper component="form" noValidate onSubmit={onSubmit} elevation={2} sx={{ borderRadius: 5, padding: { xs: 2, sm: 5 } }}>
        {saveError && <Alert severity="error" sx={{ marginBottom: 2 }}>{saveError}</Alert>}
        {EMPLOYEE_COLUMNS.map((field) => (
          <Box
            key={field}
            sx={{ display: 'grid', gridTemplateColumns: { sm: '140px 1fr' }, alignItems: 'start', marginBottom: 2 }}
          >
            <Box sx={{ paddingY: 1 }}>
              <Label text={COLUMN_LABELS[field]} htmlFor={field} variant="body1" />
            </Box>
            <Input
              id={field}
              name={field}
              type={field === 'email' ? 'email' : field === 'number' ? 'tel' : undefined}
              value={values[field]}
              onChange={(e) => change(field, e.target.value)}
              error={Boolean(errors[field])}
              helperText={errors[field]}
              {...(field === 'gender' && { select: true, SelectProps: { native: true } })}
            >
              {field === 'gender' && [
                <option key="M" value="M">Male</option>,
                <option key="F" value="F">Female</option>,
              ]}
            </Input>
          </Box>
        ))}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="outlined" disabled={saving}>{employee ? 'Save' : 'Add'}</Button>
        </Box>
      </Paper>
    </Container>
  )
}
