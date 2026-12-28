import React from 'react'
import { InputLabel } from '@mui/material';
import Typography, { type TypographyProps } from '@mui/material/Typography';

type LabelProps = { text: string, htmlFor?: string, variant?: TypographyProps['variant'] }

export default function Label({ text, htmlFor, variant = 'h5' }: LabelProps) {
  return (
    <InputLabel htmlFor={htmlFor}>
        <Typography variant={variant} component="span" color="text.primary">
            {text}
        </Typography>
    </InputLabel>
  )
}
