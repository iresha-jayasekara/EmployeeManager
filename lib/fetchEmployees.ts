export default async function fetchEmployees() {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users`)
    if(!res.ok) undefined
    return res
}
