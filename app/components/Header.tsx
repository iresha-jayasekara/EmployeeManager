import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Toolbar from '@mui/material/Toolbar';

function Header() {
  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'secondary.main'}}>
      <AppBar position="static" >
        <Toolbar >
            <Typography variant="h5" component="div" sx={{ flexGrow: 1 }}>
                Employee Manager
            </Typography>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header