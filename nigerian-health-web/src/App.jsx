import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { Box } from '@mui/material'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Features, HowItWorks, TechStack, Author, Footer } from './components/Sections'
import MealPlanner from './components/MealPlanner'
import DishDatabase from './components/DishDatabase'

const theme = createTheme({
  palette: {
    primary: { main: '#2e7d32' },
    secondary: { main: '#9C27B0' },
    background: { default: '#ffffff' },
  },
  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  shape: { borderRadius: 10 },
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ background: '#fff', minHeight: '100vh' }}>
        <Navbar />
        <Hero />
        <About />
        <Features />
        <MealPlanner />
        <DishDatabase />
        <HowItWorks />
        <TechStack />
        <Author />
        <Footer />
      </Box>
    </ThemeProvider>
  )
}
