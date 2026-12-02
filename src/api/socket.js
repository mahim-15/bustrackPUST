import { io } from 'socket.io-client';

let socket = null;

const SOCKET_URL = 'https://bustrack-pust-backend.onrender.com/tracking';

export function getSocket() {
  if (socket) return socket;

  const token = localStorage.getItem('token');

  socket = io(SOCKET_URL, {
    auth: token ? { token } : {},
    transports: ['websocket', 'polling'],
  });

  return socket;
}

export function resetSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
