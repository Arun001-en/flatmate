import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';

import authRoutes from './routes/authRoutes.js';
import listingRoutes from './routes/listingRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import aiRoutes from './routes/aiRoutes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  }
});

// Lets controllers push live events: req.app.get('io')
app.set('io', io);

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// ---------- Socket.io: only logged-in users can connect ----------
const onlineCounts = new Map();

io.use((socket, next) => {
  try {
    const payload = jwt.verify(socket.handshake.auth?.token, process.env.JWT_SECRET);
    socket.userId = String(payload.id);
    next();
  } catch {
    next(new Error('Unauthorized'));
  }
});

io.on('connection', (socket) => {
  const uid = socket.userId;

  socket.join(uid);

  onlineCounts.set(uid, (onlineCounts.get(uid) || 0) + 1);
  io.emit('presence', [...onlineCounts.keys()]);
  console.log(`⚡ User connected: ${uid}`);

  socket.on('typing', ({ receiverId }) => {
    if (receiverId) socket.to(String(receiverId)).emit('user_typing', { senderId: uid });
  });

  socket.on('disconnect', () => {
    const left = (onlineCounts.get(uid) || 1) - 1;
    if (left <= 0) onlineCounts.delete(uid);
    else onlineCounts.set(uid, left);
    io.emit('presence', [...onlineCounts.keys()]);
  });
});

// ---------- Routes ----------
app.get('/', (req, res) => {
  res.send('🚀 FlatMate Greater Noida API is running.');
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    app: 'FlatMate Greater Noida Backend API',
    timestamp: new Date().toISOString(),
    dbConnected: mongoose.connection.readyState === 1
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/messages', chatRoutes);
app.use('/api/ai', aiRoutes);

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
});

app.use((err, req, res, next) => {
  console.error('❌ Server error:', err.stack);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/flatmate_db';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully.'))
  .catch((err) => console.warn('⚠️ MongoDB connection warning:', err.message));

server.listen(PORT, () => {
  console.log(`🚀 FlatMate Express Backend Server running on http://localhost:${PORT}`);
});