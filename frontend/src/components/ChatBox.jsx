export default function ChatBox({ chat, username }) {
  return (
    <div className="flex-1 overflow-y-auto p-3 bg-gray-50 flex flex-col">
      {chat.map((c, i) => {
        const isMe = c.sender === username;

        return (
          <div
            key={i}
            className={`px-2 py-1 rounded-lg max-w-[80%] mb-1 ${
              isMe
                ? "bg-blue-500 text-white self-end"
                : c.sender === "System"
                ? "bg-gray-300 text-gray-800 self-start italic"
                : "bg-green-200 text-gray-800 self-start"
            }`}
          >
            {c.sender !== "System" && !isMe && <b>{c.sender}: </b>}
            {c.message}
          </div>
        );
      })}
    </div>
  );
}