import EmployeeList from '@/app/components/EmployeeList'
import fetchEmployees from '@/lib/fetchEmployees'

// Always render with current data instead of a copy made at build time
export const dynamic = 'force-dynamic'

export default async function Page() {
  // If the API is down the page still renders, and EmployeeList reports the problem
  const employees = await fetchEmployees().catch((error) => {
    console.error('Could not load employees:', error)
    return []
  })
  return <EmployeeList initialEmployees={employees} />
}
