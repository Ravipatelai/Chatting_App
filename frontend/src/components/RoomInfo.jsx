export default function RoomInfo({ joinedRoom, copyToClipboard }) {
  return (
    <div className="flex items-center gap-2 p-2 bg-white w-full">
      <div className="bg-gray-200 p-2 rounded flex-1">
        Room ID: {joinedRoom}
      </div>

      <button
        onClick={() => copyToClipboard(joinedRoom)}
        className="px-2 py-1 bg-blue-600 text-white rounded"
      >
        Copy
      </button>
    </div>
  );
}