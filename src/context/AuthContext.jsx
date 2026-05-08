import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user')
    return saved ? JSON.parse(saved) : null
  })

  function register(email, password, name) {
    const users = JSON.parse(localStorage.getItem('auth_users') || '[]')
    if (users.find(u => u.email === email)) {
      throw new Error('Email already registered')
    }
    const newUser = { id: Date.now(), email, password, name }
    users.push(newUser)
    localStorage.setItem('auth_users', JSON.stringify(users))
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem('auth_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    const { password: _, ...safeUser } = found
    setUser(safeUser)
    localStorage.setItem('auth_user', JSON.stringify(safeUser))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
