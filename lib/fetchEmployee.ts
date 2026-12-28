export default async function fetchEmployee(id:string) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if(!res.ok) undefined
    return res
}
