import { useEffect, useState } from 'react'
import { type Producto, type ResponseProducts } from '../interface/types'

export function useProducts({ search }: { search?: string }) {
  const [products, setProducts] = useState<Producto[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController();

    const fetchProducts = async () => {
      setLoading(true)
      try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${search || ''}`, {
          signal: controller.signal
        });

        if(!response.ok) {
          throw new Error('No se pudieron cargar los productos');
        }

        const data: ResponseProducts = await response.json();

        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        setError((error as Error).message);
        setLoading(false);
      }
    }

    void fetchProducts();

    return () => {
      controller.abort();
    }
  }, [search])

  return {
    loading,
    error,
    products,
  }
}
