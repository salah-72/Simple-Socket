import express from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, "public")));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {
    socket.broadcast.emit("userJoined", `User ${socket.id} has joined the chat`);


  socket.on("sendMessage", (message) => {
    io.emit("recieveMessage", message);
  });
});

server.listen(3000, () => {
  console.log("server is running at port 3000");
});
