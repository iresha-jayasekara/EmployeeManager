import { notFound } from 'next/navigation'
import EmployeeForm from '@/app/components/EmployeeForm'
import fetchEmployee from '@/lib/fetchEmployee'

export default async function Page({ params: { id } }: Props) {
  const employee = await fetchEmployee(id)
  if (!employee) notFound()
  return <EmployeeForm employee={employee} />
}
