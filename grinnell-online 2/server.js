const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });
app.use(express.static(__dirname));
app.get('/health', (_req, res) => res.json({ ok: true, players: io.engine.clientsCount }));
const players = new Map();
io.on('connection', socket => {
  socket.on('join', data => {
    players.set(socket.id, { id: socket.id, name: String(data?.name || 'Player').slice(0, 14), x: -20, y: 0, z: 140, face: 0 });
    io.emit('state', [...players.values()]);
  });
  socket.on('move', data => {
    const p = players.get(socket.id); if (!p || !data) return;
    p.x = clamp(data.x, -1200, 1200); p.y = clamp(data.y, 0, 20); p.z = clamp(data.z, -1200, 1200);
    p.face = Number(data.face) || 0;
    if (data.name) p.name = String(data.name).slice(0, 14);
    io.emit('state', [...players.values()]);
  });
  socket.on('disconnect', () => { players.delete(socket.id); io.emit('state', [...players.values()]); });
});
function clamp(v, min, max) { v = Number(v); return Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : 0; }
const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => console.log(`Grinnell Open Campus running on ${port}`));
