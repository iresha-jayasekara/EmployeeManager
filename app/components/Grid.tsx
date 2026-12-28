
import React from 'react';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Image from 'next/image';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { margin } from '@mui/system';
export default function SpaceGrid(props:any) {
  const {data,topSpace} = props
  


  return (
    <Grid sx={{ flexGrow: 1,marginTop:topSpace }} container spacing={2} >
      <Grid item xs={12}>
        <Grid container justifyContent="center" spacing={2}>
          {data.map((value:Partial<Employee>,index:number) => (
            <Grid key={index} item>
              <Paper
                sx={{
                  height: 140,
                  width: 150,
                  backgroundColor:"white",
                    
                }}
              >
                <Container fixed>
                  <Box sx={{ bgcolor: '#cfe8fc', margin:"-16px", padding:"2px" }} >
                    <img src={value.photo} alt={value.first_name} />
                  </Box>
                  
                  <List>
                    
                      <ListItem>
                        <ListItemText
                          primary={value.first_name?.concat(" " + value.last_name).concat("  " + value.email) }
                          secondary={value.number?.concat("  " + value.gender)}
                        />
                      </ListItem>
                    
                  </List>
          
                </Container>
              </Paper>
              
                

            </Grid>
          ))}
        </Grid>
      </Grid>
    </Grid>
  );
}