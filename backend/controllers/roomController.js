let rooms = {};

const createRoom = (roomId, socketId, name) => {
  rooms[roomId] = {
    players: [{ id: socketId, name }],
  };
};

const joinRoom = (roomId, socketId, name) => {
  rooms[roomId].players.push({
    id: socketId,
    name,
  });
};

const leaveRoom = (roomId, socketId) => {
  if (!rooms[roomId]) return;

  rooms[roomId].players = rooms[roomId].players.filter(
    (p) => p.id !== socketId
  );

  if (rooms[roomId].players.length === 0) {
    delete rooms[roomId];
  }
};

const getRooms = () => rooms;

module.exports = {
  rooms,
  createRoom,
  joinRoom,
  leaveRoom,
  getRooms,
};