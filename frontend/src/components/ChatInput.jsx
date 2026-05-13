import { motion } from "framer-motion";

export default function ChatInput({
  message,
  setMessage,
  sendMessage,
}) {
  return (
    <div className="p-2 bg-white flex gap-2 border-t w-full">
      <input
        type="text"
        placeholder="Type a message..."
        className="flex-1 border p-2 rounded"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <motion.button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={sendMessage}
        whileTap={{ scale: 0.97 }}
      >
        Send
      </motion.button>
    </div>
  );
}