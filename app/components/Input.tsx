import React from 'react'
import TextField from '@mui/material/TextField';
const Input = (props:TextProps) =>{
    const {id,label,variant,name} = props
  return (
    <TextField id={id} label={label} variant={variant} name={name}/>
  )
}
export default  Input;