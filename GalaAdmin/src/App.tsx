import { Toaster } from 'react-hot-toast'
import './App.css'
import "./template.css"
import './styles/theme.css'; // ¡Importa tus estilos personalizados aquí!
import AuthGalaProvider from './hooks/useGalaAuth/AuthGalaProvider'
import RoutesGala from './routes/routesGala'
import { ThemeProvider } from './contexts/ThemeContext';
function App() {

  return (
    
      <AuthGalaProvider>
        <ThemeProvider>
          <Toaster position="top-right" />
          <RoutesGala></RoutesGala>
        </ThemeProvider>
      </AuthGalaProvider>
    

  )
}

export default App
