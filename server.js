const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});
io.on('connection', (socket) => {
    console.log('Új felhasználó csatlakozott: ', socket.id);

    socket.on('chat message', (data) => {
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log('Felhasználó lecsatlakozott: ', socket.id);
    });

});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Chat server fut a ${PORT} porton`);
});
