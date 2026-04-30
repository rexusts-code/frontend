import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'
const BASE_URL = API_URL.includes('/api') 
  ? (API_URL.endsWith('/') ? API_URL : `${API_URL}/`)
  : (API_URL.endsWith('/') ? `${API_URL}api/` : `${API_URL}/api/`)

export const client = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

client.interceptors.request.use((config) => {
  // Fix for axios: if baseURL has a path (like /api), a leading slash in the request URL
  // will cause axios to replace the path part of the baseURL.
  if (config.url?.startsWith('/')) {
    config.url = config.url.substring(1)
  }

  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)
