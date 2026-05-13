export default function Header({
  showRoomId,
  setShowRoomId,
  showPlayers,
  setShowPlayers,
  leaveRoom,
}) {
  return (
    <div className="p-2 bg-gray-200 flex gap-2 w-full">
      <button
        className="px-3 py-1 bg-gray-700 text-white rounded"
        onClick={() => setShowRoomId(!showRoomId)}
      >
        {showRoomId ? "Hide Room ID" : "Show Room ID"}
      </button>

      <button
        className="px-3 py-1 bg-gray-700 text-white rounded"
        onClick={() => setShowPlayers(!showPlayers)}
      >
        {showPlayers ? "Hide Name" : "Show Name"}
      </button>

      <button
        onClick={leaveRoom}
        className="px-3 py-1 bg-red-600 text-white rounded"
      >
        Leave Room
      </button>
    </div>
  );
}