import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Toolbar from '@mui/material/Toolbar';

function Footer() {
  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'secondary.main'}}>
      <AppBar position="static" >
        <Toolbar >
            <Typography variant="h6" component="span" sx={{ flexGrow: 1 }} align="center">
                All Right Recieved 2023
            </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Footer