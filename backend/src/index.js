import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import authRoutes from '../routes/auth.js';
import fileRoutes from '../routes/file.js';
import logRoutes from '../routes/log.js';
import userRoutes from '../routes/user.js';

// Load environment variables
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/uploads', express.static('uploads'));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/file', fileRoutes);
app.use('/api/logs', logRoutes);
app.use('/api/user', userRoutes);

const basePort = Number(process.env.PORT || 5000);

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  const startServer = (port) => {
    const server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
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
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
});
