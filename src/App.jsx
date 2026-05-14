import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import AppRoutes from './routes/AppRoutes'

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </AuthProvider>
  </BrowserRouter>
)

export default App
