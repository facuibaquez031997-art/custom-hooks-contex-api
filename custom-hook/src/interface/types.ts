export type Producto = {
  id: number
  title: string
  description: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand: string
  category: string
  thumbnail: string
  images: string[]
}

export type ResponseProducts = {
  products: Producto[]
}

export type ProductoEncarrito = Producto & {
  cantidad: number
}

export type User = {
  id: string
  name: string
  email: string
}

export type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  error: string | null
}
