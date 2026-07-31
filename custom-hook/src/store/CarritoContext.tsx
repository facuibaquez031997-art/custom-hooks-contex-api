import { createContext, useCallback, useMemo, type ReactNode } from 'react'
import type { Producto, ProductoEncarrito } from '../interface/types'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEY } from '../constants/contstans'

type CartContextValue = {
  items: ProductoEncarrito[]
  addItem: (product: Producto) => void
  removeItem: (productId: number) => void
  changeItemQuantity: (productId: number, cantidad: number) => void
  clearCart: () => void
  totalItems: number
  totalPrecio: number
}

export const CartContext = createContext<CartContextValue | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useLocalStorage<ProductoEncarrito[]>(STORAGE_KEY, [])

  const addItem = useCallback(
    (producto: Producto) => {
      setItems((prev) => {
        const existente = prev.find((item) => item.id === producto.id)
        if (existente) {
          return prev.map((item) =>
            item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
          )
        }

        return [...prev, { ...producto, cantidad: 1 }]
      })
    },
    [setItems]
  )

  const removeItem = useCallback(
    (productId: number) => {
      setItems((prev) => prev.filter((item) => item.id !== productId))
      return
    },
    [setItems]
  )

  const changeItemQuantity = useCallback(
    (productId: number, cantidad: number) => {
      if (cantidad <= 0) {
        setItems((prev) => prev.filter((item) => item.id !== productId))
        return
      }
      setItems((prev) => prev.map((item) => (item.id === productId ? { ...item, cantidad } : item)))
    },
    [setItems]
  )

  const clearCart = useCallback(() => setItems([]), [setItems])

  // 3. Valores derivados: se recalculan solo cuando items cambia
  const totalItems = useMemo(() => items.reduce((acc, item) => acc + item.cantidad, 0), [items])

  const totalPrecio = useMemo(
    () => items.reduce((acc, item) => acc + item.price * item.cantidad, 0),
    [items]
  )

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      changeItemQuantity,
      clearCart,
      totalItems,
      totalPrecio,
    }),
    [items, addItem, removeItem, changeItemQuantity, clearCart, totalItems, totalPrecio]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
