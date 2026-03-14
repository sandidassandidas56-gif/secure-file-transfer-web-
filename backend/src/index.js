import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

dotenv.config();

const app = express();
app.use(cors());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST'] }
});

const devices = new Map();
const rooms = new Map();

const buildDeviceList = () =>
  Array.from(devices.entries()).map(([id, info]) => ({
    id,
    name: info.name,
    status: info.status || 'available'
  }));

const generateCode = () => {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return digits.toString();
};

io.on('connection', (socket) => {
  socket.on('register', (payload) => {
    const name = payload?.deviceName || 'Unknown Device';
    devices.set(socket.id, { name, status: 'available' });
    io.emit('devices', buildDeviceList());
  });

  socket.on('status-update', (payload) => {
    const status = payload?.status || 'available';
    const device = devices.get(socket.id);
    if (!device) return;
    devices.set(socket.id, { ...device, status });
    io.emit('devices', buildDeviceList());
  });

  socket.on('request-connect', (payload, ack) => {
    const targetId = payload?.targetId;
    if (!targetId || !devices.has(targetId)) {
      ack?.({ ok: false, message: 'Device not available' });
      return;
    }
    const code = generateCode();
    rooms.set(code, { from: socket.id, to: targetId });
    socket.join(code);
    io.to(targetId).emit('connect-request', {
      fromId: socket.id,
      fromName: devices.get(socket.id)?.name || 'Unknown Device',
      code
    });
    ack?.({ ok: true, code });
  });

  socket.on('accept-connect', (payload, ack) => {
    const code = payload?.code;
    if (!code || !rooms.has(code)) {
      ack?.({ ok: false, message: 'Invalid code' });
      return;
    }
    socket.join(code);
    io.to(code).emit('peer-joined', { code });
    ack?.({ ok: true });
  });

  socket.on('decline-connect', (payload) => {
    const code = payload?.code;
    const room = rooms.get(code);
    if (room?.from) {
      io.to(room.from).emit('connect-declined', { code });
    }
    rooms.delete(code);
  });

  socket.on('create-room', (payload, ack) => {
    const code = generateCode();
    rooms.set(code, { from: socket.id, to: null });
    socket.join(code);
    ack?.({ ok: true, code });
  });

  socket.on('join-room', (payload, ack) => {
    const code = payload?.code;
    if (!code) {
      ack?.({ ok: false, message: 'Missing code' });
      return;
    }
    if (!rooms.has(code)) {
      rooms.set(code, { from: null, to: socket.id });
    }
    socket.join(code);
    io.to(code).emit('peer-joined', { code });
    ack?.({ ok: true, code });
  });

  socket.on('signal', (payload) => {
    const code = payload?.code;
    const data = payload?.data;
    if (!code || !data) return;
    socket.to(code).emit('signal', { from: socket.id, data });
  });

  socket.on('disconnect', () => {
    devices.delete(socket.id);
    io.emit('devices', buildDeviceList());
  });
});

const basePort = Number(process.env.PORT || 5003);
const startServer = (port) => {
  server.listen(port, () => {
    console.log(`Signaling server running on port ${port}`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`Port ${port} is in use, trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
};

startServer(basePort);
