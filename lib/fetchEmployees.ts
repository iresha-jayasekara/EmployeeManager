import { employeeApiUrl } from './employeeApiUrl'

/** Server-side fetch of the full list, used to render the first page load. */
export default async function fetchEmployees(): Promise<Employee[]> {
    const res = await fetch(employeeApiUrl(), { cache: 'no-store' })
    if (!res.ok) throw new Error(`Employee API responded with ${res.status}`)
    return res.json()
}
