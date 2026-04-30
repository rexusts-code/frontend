import { useEffect, useState, useCallback } from 'react'
import { io, Socket } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || window.location.origin

interface UseSocketReturn {
  connected: boolean
  sendMessage: (event: string, data: unknown) => void
  onMessage: (event: string, callback: (data: unknown) => void) => () => void
  disconnect: () => void
}

export function useSocket(): UseSocketReturn {
  const [socket] = useState<Socket>(() => {
    const token = localStorage.getItem('token')
    return io(SOCKET_URL, {
      auth: { token },
      transports: ['websocket'],
    })
  })
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    socket.on('connect', () => {
      setConnected(true)
      console.log('Socket connected')
    })

    socket.on('disconnect', () => {
      setConnected(false)
      console.log('Socket disconnected')
    })

    socket.on('error', (error: unknown) => {
      console.error('Socket error:', error)
    })

    return () => {
      socket.off('connect')
      socket.off('disconnect')
      socket.off('error')
      socket.close()
    }
  }, [socket])

  const sendMessage = useCallback((event: string, data: unknown) => {
    socket.emit(event, data)
  }, [socket])

  const onMessage = useCallback(
    (event: string, callback: (data: unknown) => void) => {
      socket.on(event, callback)
      return () => {
        socket.off(event, callback)
      }
    },
    [socket]
  )

  const disconnect = useCallback(() => {
    socket.disconnect()
    setConnected(false)
  }, [socket])

  return { connected, sendMessage, onMessage, disconnect }
}
