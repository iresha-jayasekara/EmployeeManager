'use client'
import React, { useState, FormEvent } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import ButtonComponent from '@/app/components/Button'
import Grid from '@mui/material/Grid';
import Label from '@/app/components/Label';
import Input from '@/app/components/Input';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';

export default function Page() {
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [gender, setGender] = useState('M');
 
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsLoading(true) // Set loading to true when the request starts
    
    console.log(new FormData(event.currentTarget))
 
    try {
      const formData = new FormData(event.currentTarget)
      console.log(formData)
      // const response = await fetch('/api/submit', {
      //   method: 'POST',
      //   body: formData,
      // })
 
      // // Handle response if necessary
      // const data = await response.json()
      // ...
    } catch (error) {
      // Handle error if necessary
      console.error(error)
    } finally {
      setIsLoading(false) // Set loading to false when the request completes
    }
  }

  const clickGender = (e:any) =>{
    
    setGender(e.target.value)
  }
 
  return (
<form onSubmit={onSubmit}>
<Grid container spacing={2}>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    <Label text="First Name"/>
  </Grid>
  <Grid item xs={2}>
    <Input id="1" name="first_name" label="" variant="filled"/>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    <Label text="Last Name"/>
  </Grid>
  <Grid item xs={2}>
    <Input id="2" name="last_name" label="" variant="filled"/>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    <Label text="Email"/>
  </Grid>
  <Grid item xs={2}>
    <Input id="3" name="eamil" label="" variant="filled"/>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    <Label text="Phone"/>
  </Grid>
  <Grid item xs={2}>
    <Input id="4" name="number" label="" variant="filled"/>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    <Label text="Gender"/>
  </Grid>
  <Grid item xs={2}>
  <Select
    labelId="demo-simple-select-label"
    id="5"
    value={gender}
    label="gender"
    name="gender"
    onChange={clickGender}
    style={{width:"100%"}}
  >
    <MenuItem value={"M"}>M</MenuItem>
    <MenuItem value={"F"}>F</MenuItem>
    
  </Select>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
  <Grid item xs={4}>
  </Grid>
  <Grid item xs={2}>
    
  </Grid>
  <Grid item xs={2}>
    <button type="submit">Add</button>
    <button type="reset">Clear</button>
  </Grid>
  <Grid item xs={4}>    
  </Grid>
</Grid>
</form>
  )
}