'use client'
import React, { useState, FormEvent, useEffect } from 'react'
import Label from '@/app/components/Label'
import Link from "next/link"
import {POST} from '@/app/api/todos/route'
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
 
export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const [title, setTitle] = useState(''); 
  const [description , setDescription] = useState(''); 
  const [errors,setErrors] = useState({}); 


    
  useEffect(() => { 
    console.log(title)
    let errors = {
      title:'',
      description:''
    }
  
    if (!title) { 
      errors.title = 'Title is required.'; 
    } 
  
    if (!description) { 
      errors.description = 'Description is required.'; 
    } 
    setErrors(errors)
}, [title, description]); 

 
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true)
    setError(null)
 
    try {
      const formData = new FormData(event.currentTarget)
      console.log(formData)
      const response = await POST(formData)
 
      if (!response.ok) {
        throw new Error('Failed to submit the data. Please try again.')
      } 
      
      const data = await response.json()
      
    } catch (error:any) {
      setError(error.message)
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }
 
  return (
<Grid container spacing={2}>
  <Grid item xs={2}>
  <Link href='/todos/list'>BACK</Link>
  </Grid>
  <Grid item xs={5}>
  </Grid>
  <Grid item xs={5}>
  </Grid>
  <Grid item xs={4}>  
  </Grid>
  <Grid item xs={4}>
  <Stack sx={{ width: '100%' }} spacing={2}>
  {error && <Alert severity="error">{error}</Alert>}
</Stack>
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={4}>
  <form onSubmit={onSubmit}>
        <Label text="Title"/>
        <input type="text" name="title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        {Object.keys(errors).length !== 0 && <p>{"error"}</p>}
        
        <Label text="Description"/>
        <input type="text" name="description" value={description} onChange={(e)=>setDescription(e.target.value)}/>
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Submit'}
        </button>
      </form>
  </Grid>
  <Grid item xs={4}>
  </Grid>
  </Grid>
    // <div>
    //   <Link href='/todos/list'>BACK</Link>
      
    //   <form onSubmit={onSubmit}>
    //     <Label text="Title"/>
    //     <input type="text" name="name" />
    //     <Label text="Description"/>
    //     <input type="text" name="description" />
    //     <button type="submit" disabled={isLoading}>
    //       {isLoading ? 'Loading...' : 'Submit'}
    //     </button>
    //   </form>
    // </div>
  )
}