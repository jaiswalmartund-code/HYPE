import React, { createContext, useContext, useState, useEffect } from 'react'
import { User } from '../types'
import { loginApi, registerApi, getMeApi, clearUsersApi } from '../api/authApi'

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  clearDbUsers: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('hype_jwt_token'))
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('hype_jwt_token')
      if (storedToken) {
        try {
          const userData = await getMeApi()
          setUser(userData)
          setToken(storedToken)
        } catch (err) {
          console.warn('Session expired or invalid token:', err)
          localStorage.removeItem('hype_jwt_token')
          setToken(null)
          setUser(null)
        }
      } else {
        setUser(null)
        setToken(null)
      }
      setLoading(false)
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    const data = await loginApi(email, password)
    localStorage.setItem('hype_jwt_token', data.token)
    setToken(data.token)
    setUser(data.user)
  }

  const register = async (name: string, email: string, password: string) => {
    const data = await registerApi(name, email, password)
    localStorage.setItem('hype_jwt_token', data.token)
    setToken(data.token)
    setUser(data.user)
  }

  const logout = () => {
    localStorage.removeItem('hype_jwt_token')
    setToken(null)
    setUser(null)
  }

  const clearDbUsers = async () => {
    await clearUsersApi()
    logout()
  }

  const refreshUser = async () => {
    if (token) {
      try {
        const userData = await getMeApi()
        setUser(userData)
      } catch (e) {
        logout()
      }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user && !!token,
        loading,
        login,
        register,
        logout,
        clearDbUsers,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
