import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    // Inicialización lazy: solo corre una vez al montar
    try {
      const raw = localStorage.getItem(key)
      // Si no hay nada guardado → valor inicial
      // Si hay algo → parseamos (puede fallar si está corrupto)
      return raw ? (JSON.parse(raw) as T) : initialValue
    } catch {
      // JSON inválido, storage corrupto, permisos denegados → fallback seguro
      return initialValue
    }
  })

  useEffect(() => {
    // Cada vez que value cambia, lo sincronizamos al storage
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  // Devuelve la misma API que useState: [value, setter]
  return [value, setValue] as [T, Dispatch<SetStateAction<T>>]
}
