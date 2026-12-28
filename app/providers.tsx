'use client'
import React, { useState } from 'react'
import { Provider } from 'react-redux'
import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import { ViewModeProvider } from '@/app/context/ViewModeContext'
import { createStore } from '@/store'

const theme = createTheme({
  palette: { primary: { main: '#6200ee' } },
})

export default function Providers({ children }: { children: React.ReactNode }) {
  // One store per visitor: a shared one would leak data between requests on the server
  const [store] = useState(createStore)

  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ViewModeProvider>{children}</ViewModeProvider>
      </ThemeProvider>
    </Provider>
  )
}
