import React from 'react'
import { InputLabel } from '@mui/material';
import Typography from '@mui/material/Typography';

export default function Label(props) {
    const {text} = props
  return (
    <InputLabel htmlFor="input-with-icon-adornment">
        
        <Typography variant="h5" component="span" sx={{ flexGrow: 1 }}>
            {text}
        </Typography>
    </InputLabel>
  )
}
