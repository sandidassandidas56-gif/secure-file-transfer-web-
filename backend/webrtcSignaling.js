export const registerWebrtcSignaling = (io, socket) => {
  socket.on('signal', (payload) => {
    const code = payload?.code;
    const data = payload?.data;
    if (!code || !data) return;
    socket.to(code).emit('signal', { from: socket.id, data });
  });
};
