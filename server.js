// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Middleware para servir archivos estáticos
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('🟢 Usuario conectado:', socket.id);

  socket.on('mensaje', (data) => {
    console.log('📩 Mensaje recibido:', data);

    // Enviar mensaje a todos los clientes (incluido el remitente)
    io.emit('mensaje', data);
  });

  socket.on('disconnect', () => {
    console.log('🔴 Usuario desconectado:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('🚀 Servidor escuchando en http://localhost:3000');
});
