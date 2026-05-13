import { motion } from "framer-motion";

export default function JoinRoom({
  username,
  setUsername,
  roomId,
  setRoomId,
  createRoom,
  joinRoom,
}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 w-full text-center">
      <div className="mb-6 flex flex-col items-center">
        <motion.div
          className="w-20 h-20 rounded-full flex items-center justify-center mb-3 shadow-lg bg-gradient-to-br from-blue-400 to-indigo-500 text-white text-xl font-bold"
          whileHover={{ scale: 1.08 }}
        >
          RC
        </motion.div>

        <h1 className="text-3xl font-bold text-blue-600">
          Ravi Chatting App
        </h1>

        <p className="text-sm text-gray-600 mt-2">
          Made with ❤️ by Ravi
        </p>
      </div>

      <input
        type="text"
        placeholder="Enter your name"
        className="border p-2 rounded w-full max-w-md mb-4"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
        <button
          onClick={createRoom}
          className="px-4 py-2 bg-green-600 text-white rounded-lg"
        >
          Create Room
        </button>

        <input
          type="text"
          placeholder="Room ID"
          className="border p-2 rounded flex-1"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />

        <button
          onClick={joinRoom}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Join Room
        </button>
      </div>
    </div>
  );
}