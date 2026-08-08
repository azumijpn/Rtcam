const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Servir arquivos estáticos
app.use(express.static('public'));

// WebSocket para streams
wss.on('connection', (ws) => {
    console.log('Cliente conectado');
    
    // Simular stream (substitua com FFmpeg)
    const interval = setInterval(() => {
        ws.send('dados do stream...');
    }, 1000);
    
    ws.on('close', () => {
        clearInterval(interval);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});