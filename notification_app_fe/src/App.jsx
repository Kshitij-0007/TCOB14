import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import Navbar from './components/Navbar'
import AllNotifications from './pages/AllNotifications'
import PriorityNotifications from './pages/PriorityNotifications'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1565c0'
    }
  },
  typography: {
    fontFamily: 'Arial, sans-serif'
  }
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route path="/" element={<AllNotifications />} />
          <Route path="/priority" element={<PriorityNotifications />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}