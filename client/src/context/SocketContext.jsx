import { createContext, useContext, useEffect, useRef, useState } from 'react'

const SocketContext = createContext(null)

export function SocketProvider({ children }) {
  const wsRef = useRef(null)
  const listeners = useRef(new Set())
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    let cancelled = false

    fetch('/api/sessions', { credentials: 'include' }).then(() => {
      if (cancelled) return
      const ws = new WebSocket(`ws://${location.host}/ws`)
      wsRef.current = ws

      ws.onopen = () => setConnected(true)
      ws.onclose = () => setConnected(false)
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data)
        listeners.current.forEach((fn) => fn(data))
      }
    })

    return () => {
      cancelled = true
      wsRef.current?.close()
    }
  }, [])

  function send(data) {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data))
    }
  }

  function subscribe(fn) {
    listeners.current.add(fn)
    return () => listeners.current.delete(fn)
  }

  return (
    <SocketContext.Provider value={{ send, subscribe, connected }}>
      {children}
    </SocketContext.Provider>
  )
}

export const useSocket = () => useContext(SocketContext)