import axios from 'axios'
import React, { createContext, useContext, useState, useEffect } from 'react'
import { API_BASE_URL } from '../utils/api'

const userContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          setUser(null)
          setLoading(false)
          return
        }

        const response = await axios.get(
          `${API_BASE_URL}/api/auth/verify?t=${Date.now()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Cache-Control": "no-cache",
              Pragma: "no-cache"
            }
          }
        )

        if (response.status === 200 && response.data && response.data.success) {
          setUser(response.data.user)
        } else {
          setUser(null)
        }
      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    verifyUser()
  }, [])

  const login = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("token")
  }

  return (
    <userContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </userContext.Provider>
  )
}

export const useAuth = () => useContext(userContext)
export default AuthProvider