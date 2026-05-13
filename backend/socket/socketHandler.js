const { Server } = require("socket.io");

const generateRoomId = require("../utils/generateRoomId");

const {
  rooms,
  createRoom,
  joinRoom,
  leaveRoom,
} = require("../controllers/roomController");

function socketHandler(server) {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("🔌 User connected:", socket.id);

    // Create Room
    socket.on("create-room", ({ name }, callback) => {
      const roomId = generateRoomId();

      createRoom(roomId, socket.id, name);

      socket.join(roomId);

      io.to(roomId).emit("player-list", rooms[roomId].players);

      callback({ roomId });

      console.log(`🏠 Room created: ${roomId}`);
    });

    // Join Room
    socket.on("join-room", ({ roomId, name }, callback) => {
      if (!rooms[roomId]) {
        return callback({
          success: false,
          message: "Room not found",
        });
      }

      socket.join(roomId);

      joinRoom(roomId, socket.id, name);

      io.to(roomId).emit("player-list", rooms[roomId].players);

      io.to(roomId).emit("chat-message", {
        sender: "System",
        message: `${name} joined the room.`,
      });

      callback({
        success: true,
        roomId,
      });
    });

    // Leave Room
    socket.on("leave-room", ({ roomId, name }, callback) => {
      leaveRoom(roomId, socket.id);

      socket.leave(roomId);

      if (rooms[roomId]) {
        io.to(roomId).emit("player-list", rooms[roomId].players);

        io.to(roomId).emit("chat-message", {
          sender: "System",
          message: `${name} left the room.`,
        });
      }

      callback({
        success: true,
      });
    });

    // Chat
    socket.on("chat-message", ({ roomId, sender, message }) => {
      if (!rooms[roomId]) return;

      io.to(roomId).emit("chat-message", {
        sender,
        message,
      });
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("❌ User disconnected:", socket.id);

      for (let roomId in rooms) {
        const player = rooms[roomId].players.find(
          (p) => p.id === socket.id
        );

        if (player) {
          leaveRoom(roomId, socket.id);

          if (rooms[roomId]) {
            io.to(roomId).emit(
              "player-list",
              rooms[roomId].players
            );

            io.to(roomId).emit("chat-message", {
              sender: "System",
              message: `${player.name} disconnected.`,
            });
          }
        }
      }
    });
  });
}

module.exports = socketHandler;