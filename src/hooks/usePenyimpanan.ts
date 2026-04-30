export function useStorage() {
  const setItem = (key: string, value: unknown) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.error('Failed to save to localStorage:', err)
    }
  }

  const getItem = <T,>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (err) {
      console.error('Failed to read from localStorage:', err)
      return null
    }
  }

  const removeItem = (key: string) => {
    try {
      localStorage.removeItem(key)
    } catch (err) {
      console.error('Failed to remove from localStorage:', err)
    }
  }

  const clear = () => {
    try {
      localStorage.clear()
    } catch (err) {
      console.error('Failed to clear localStorage:', err)
    }
  }

  const setSession = (key: string, value: unknown) => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value))
    } catch (err) {
      console.error('Failed to save to sessionStorage:', err)
    }
  }

  const getSession = <T,>(key: string): T | null => {
    try {
      const item = sessionStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (err) {
      console.error('Failed to read from sessionStorage:', err)
      return null
    }
  }

  const removeSession = (key: string) => {
    try {
      sessionStorage.removeItem(key)
    } catch (err) {
      console.error('Failed to remove from sessionStorage:', err)
    }
  }

  return {
    setItem,
    getItem,
    removeItem,
    clear,
    setSession,
    getSession,
    removeSession,
  }
}
