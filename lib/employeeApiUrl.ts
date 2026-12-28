/** Address of the Express API, for server-side code only. */
export function employeeApiUrl(id?: string) {
  const base = process.env.EMPLOYEE_API_URL ?? 'http://127.0.0.1:4000'
  return id === undefined ? `${base}/employee` : `${base}/employee/${encodeURIComponent(id)}`
}
