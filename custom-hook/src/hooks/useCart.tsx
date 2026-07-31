import { useContext } from 'react'
import { CartContext } from '../store/CarritoContext'

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error(
      'useCarrito debe usarse dentro de CarritoProvider. ' +
        'Asegurate de que CarritoProvider envuelva tu App o el componente que lo usa.'
    )
  }

  return context
}
