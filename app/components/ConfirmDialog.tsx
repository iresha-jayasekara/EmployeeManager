import React from 'react'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'

type ConfirmDialogProps = {
  title: string
  message: string
  confirmText: string
  busy: boolean
  error: string | null
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ title, message, confirmText, busy, error, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <Dialog open onClose={busy ? undefined : onCancel} aria-labelledby="confirm-title">
      <DialogTitle id="confirm-title">{title}</DialogTitle>
      <DialogContent>
        {message}
        {error && <Alert severity="error" sx={{ marginTop: 2 }}>{error}</Alert>}
      </DialogContent>
      <DialogActions>
        <Button onClick={onCancel} disabled={busy}>Cancel</Button>
        <Button onClick={onConfirm} disabled={busy} color="error" variant="contained">{confirmText}</Button>
      </DialogActions>
    </Dialog>
  )
}
