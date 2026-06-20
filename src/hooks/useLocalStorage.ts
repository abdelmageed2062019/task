import { useEffect, useState } from 'react'

export function useLocalStorage<T>(key: string, initialValue: T, deserialize?: (raw: T) => T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue
    }

    try {
      const item = window.localStorage.getItem(key)

      if (!item) return initialValue
      const parsed = JSON.parse(item) as T
      return deserialize ? deserialize(parsed) : parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(key, JSON.stringify(storedValue))
  }, [key, storedValue])

  return [storedValue, setStoredValue] as const
}
