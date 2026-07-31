import { createContext, useCallback, useState, type ReactNode } from 'react'
import type { AuthContextValue, User } from '../interface/types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { AUTH_STORAGE_KEY } from '../constants/contstans'

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useLocalStorage<User | null>(AUTH_STORAGE_KEY, null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulación de llamada a API — reemplazar con fetch real
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (email === 'admin@test.com' && password === '123456') {
        const loggedUser: User = {
          id: '1',
          name: 'Admin',
          email,
        }
        setUser(loggedUser)
      } else {
        throw new Error('Credenciales incorrectas')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setError(null)
  }, [])

  const value: AuthContextValue = {
    user,
    isAuthenticated: user !== null,
    isLoading,
    login,
    logout,
    error,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
