const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.FRONTEND_ORIGIN || '*' } });

io.on('connection', (socket) => {
  socket.on('join_conversation', ({ conversationId }) => {
    socket.join(`conversation:${conversationId}`);
  });
  socket.on('leave_conversation', ({ conversationId }) => {
    socket.leave(`conversation:${conversationId}`);
  });
});

app.set('io', io);
const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Server listening on', PORT));
