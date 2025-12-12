import React, { createContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    token: localStorage.getItem('token') || null,
    role: localStorage.getItem('role') || null,
    user_id: localStorage.getItem('user_id') || null,
  })

  useEffect(() => {
    if (auth.token) {
      localStorage.setItem('token', auth.token)
      localStorage.setItem('role', auth.role)
      localStorage.setItem('user_id', auth.user_id)
    } else {
      localStorage.removeItem('token')
      localStorage.removeItem('role')
      localStorage.removeItem('user_id')
    }
  }, [auth])

  const login = ({ access_token, role, user_id }) => {
    setAuth({ token: access_token, role, user_id })
  }

  const logout = () => {
    setAuth({ token: null, role: null, user_id: null })
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext
