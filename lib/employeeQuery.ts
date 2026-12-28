export const EMPLOYEE_COLUMNS = ['first_name', 'last_name', 'email', 'number', 'gender'] as const

export type EmployeeColumn = (typeof EMPLOYEE_COLUMNS)[number]

export type EmployeeQuery = {
  search?: string
  searchBy?: EmployeeColumn
  sortBy?: EmployeeColumn
  order?: 'asc' | 'desc'
}

export const COLUMN_LABELS: Record<EmployeeColumn, string> = {
  first_name: 'First Name',
  last_name: 'Last Name',
  email: 'Email',
  number: 'Phone',
  gender: 'Gender',
}
