import React from 'react'
import Link from 'next/link'

export default function NotFound() {
  return (
    <>
        <h2>Not Found</h2>
        <p>Could not find the employee</p>
        <Link href="/employee/list">Back to the list</Link>
    </>
  )
}
