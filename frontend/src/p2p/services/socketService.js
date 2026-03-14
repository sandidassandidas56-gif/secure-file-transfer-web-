import { io } from 'socket.io-client';

export const createSocketService = (url) => {
  const socket = io(url, { transports: ['polling'], upgrade: false });

  const on = (event, handler) => {
    socket.on(event, handler);
    return () => socket.off(event, handler);
  };

  const emit = (event, payload, ack) => socket.emit(event, payload, ack);

  return {
    socket,
    on,
    emit,
    disconnect: () => socket.disconnect(),
    register: (deviceName) => emit('register', { deviceName }),
    updateStatus: (status) => emit('status-update', { status }),
    requestConnect: (targetId, ack) => emit('request-connect', { targetId }, ack),
    acceptConnect: (code, ack) => emit('accept-connect', { code }, ack),
    declineConnect: (code) => emit('decline-connect', { code }),
    createRoom: (ack) => emit('create-room', {}, ack),
    joinRoom: (code, ack) => emit('join-room', { code }, ack),
    signal: (code, data) => emit('signal', { code, data })
  };
};
