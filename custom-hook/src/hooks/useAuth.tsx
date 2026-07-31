import { useContext } from 'react'
import { AuthContext } from '../store/AuthContext'

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth debe usarse dentro de AuthProvider. ' +
        'Asegurate de que AuthProvider envuelva tu App o el componente que lo usa.'
    )
  }

  return context
}
