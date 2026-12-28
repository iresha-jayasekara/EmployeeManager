import { employeeApiUrl } from './employeeApiUrl'

/** Server-side fetch of one employee. Returns undefined when there is no such employee. */
export default async function fetchEmployee(id: string): Promise<Employee | undefined> {
    const res = await fetch(employeeApiUrl(id), { cache: 'no-store' })
    if (res.status === 404 || res.status === 400) return undefined
    if (!res.ok) throw new Error(`Employee API responded with ${res.status}`)
    return res.json()
}
