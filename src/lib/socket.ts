import { io, Socket } from "socket.io-client"

let socket:Socket|null=null

export const getSocket = (): Socket | null => {
  // If the socket server isn't configured or isn't running, the app should still work.
  const url = process.env.NEXT_PUBLIC_SOCKET_SERVER
  if (!url) return null

  if (!socket) {
    socket = io(url, {
      autoConnect: true,
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 3,
      reconnectionDelay: 500,
      timeout: 5000,
    })

    socket.on("connect_error", () => {
      // Stop infinite console spam if server is down.
      try {
        socket?.disconnect()
      } catch {}
    })
  }

  return socket
}