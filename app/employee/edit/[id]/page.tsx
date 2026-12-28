import React from 'react'
import fetchEmployee from '@/lib/fetchEmployee'
import notFound from './notFound'
export default async function page({params:{id}}:Props) {
    const res = await fetchEmployee(id)
    if(!res.ok) notFound()
    return res
}
