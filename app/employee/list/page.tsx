
'use client'
import React from 'react'
import SpaceGrid from '@/app/components/Grid'
import ButtonComponent from '@/app/components/Button'
import Grid from '@mui/material/Grid';
//import {promises as fs} from 'fs'
import fsPromises from 'fs/promises';
import path from 'path'
import { Slider } from '@mui/material';

import { NextResponse } from 'next/server'

import { promises as fs } from 'fs';

import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default async function page() {
  console.log("Breakpoint");
  // const file = await fs.readFile(process.cwd() + '/app/data/employees.json', 'utf8');
  // const empData = JSON.parse(file)
  const filePath = path.join(process.cwd(), '/app/data/employees.json');

  const data = await fs.readFile(filePath);

  const empData = JSON.parse(data);
  

  return (
  
<Grid container >
  <Grid 
  
  container
  direction="row"
  alignItems="center"
  style={{ width: "100%", textAlign: "center" }}
  >
   
  </Grid>
  <Grid  >
  <ButtonComponent url='/employee/add' text='Add Employee' varient='contained' color='secondary' type="button"/>
  </Grid>
  <Grid>
    
  </Grid>
  <Grid>

    <Stack spacing={2}>
      <Pagination
        count={10}
        renderItem={(item) => (
          <PaginationItem
            slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
            {...item}
          />
        )}
      />
    </Stack>
  </Grid>
</Grid>
    
    
    
  )
    


}
