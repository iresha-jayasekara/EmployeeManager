import BasicTable from '@/app/components/Table'
import Link from "next/link"
import { Data } from '@/app/api/todos/route'

export default  async function Page() {
    const todos = await Data()
    return (<><Link href='/todos/add'>NEW</Link><BasicTable data={todos} /></>)
}

