const express = require("express");
const { createServer } = require('node:http');
const { join } = require('node:path');
const { Server } = require('socket.io');


const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(join(__dirname, 'index.html'));
})

io.on('connection', (socket) => {
  socket.on("chat msg", (msg) => {
    console.log(msg);
    io.emit("message", {
      text: msg,
      sender: socket.id
    });
  })
})

server.listen(8000, () => {
  console.log("listening on port 8000");
})
