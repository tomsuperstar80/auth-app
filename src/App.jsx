import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'

function AppContent() {
  const { user } = useAuth()
  const [page, setPage] = useState('login')

  if (user) return <DashboardPage />
  if (page === 'register') return <RegisterPage onSwitch={() => setPage('login')} />
  return <LoginPage onSwitch={() => setPage('register')} />
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
