import React from 'react'
import TextField, { type TextFieldProps } from '@mui/material/TextField';

/** Filled text field that gets a red border while it has an error. */
const Input = (props: TextFieldProps) => (
    <TextField
        variant="filled"
        hiddenLabel
        fullWidth
        size="small"
        sx={{ '& .MuiFilledInput-root.Mui-error': { border: '1px solid', borderColor: 'error.main' } }}
        {...props}
    />
)
export default  Input;
