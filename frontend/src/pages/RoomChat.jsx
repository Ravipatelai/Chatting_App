import { useEffect, useState } from "react";

import socket from "../socket/socket";

import JoinRoom from "../components/JoinRoom";
import Header from "../components/Header";
import RoomInfo from "../components/RoomInfo";
import PlayerList from "../components/PlayerList";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";

export default function RoomChat() {
  const [roomId, setRoomId] = useState("");
  const [joinedRoom, setJoinedRoom] = useState("");
  const [players, setPlayers] = useState([]);
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("");

  const [showRoomId, setShowRoomId] = useState(false);
  const [showPlayers, setShowPlayers] = useState(false);

  useEffect(() => {
    socket.on("player-list", (playerList) => {
      setPlayers(playerList);
    });

    socket.on("chat-message", ({ sender, message }) => {
      setChat((prev) => [...prev, { sender, message }]);
    });

    return () => {
      socket.off("player-list");
      socket.off("chat-message");
    };
  }, []);

  const createRoom = () => {
    if (!username.trim()) return alert("Enter your name");

    socket.emit("create-room", { name: username }, (res) => {
      setJoinedRoom(res.roomId);
      setRoomId(res.roomId);
    });
  };

  const joinRoom = () => {
    if (!username.trim() || !roomId.trim()) {
      return alert("Enter name & room ID");
    }

    socket.emit(
      "join-room",
      {
        roomId,
        name: username,
      },
      (res) => {
        if (res.success) {
          setJoinedRoom(roomId);
        } else {
          alert(res.message);
        }
      }
    );
  };

  const leaveRoom = () => {
    socket.emit(
      "leave-room",
      {
        roomId: joinedRoom,
        name: username,
      },
      (res) => {
        if (res.success) {
          setJoinedRoom("");
          setPlayers([]);
          setChat([]);
          setRoomId("");
        }
      }
    );
  };

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("chat-message", {
      roomId: joinedRoom,
      sender: username,
      message,
    });

    setMessage("");
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="w-full h-screen flex flex-col bg-gray-100">
      {!joinedRoom ? (
        <JoinRoom
          username={username}
          setUsername={setUsername}
          roomId={roomId}
          setRoomId={setRoomId}
          createRoom={createRoom}
          joinRoom={joinRoom}
        />
      ) : (
        <div className="flex flex-col w-full h-full">
          <Header
            showRoomId={showRoomId}
            setShowRoomId={setShowRoomId}
            showPlayers={showPlayers}
            setShowPlayers={setShowPlayers}
            leaveRoom={leaveRoom}
          />

          {showRoomId && (
            <RoomInfo
              joinedRoom={joinedRoom}
              copyToClipboard={copyToClipboard}
            />
          )}

          {showPlayers && <PlayerList players={players} />}

          <ChatBox chat={chat} username={username} />

          <ChatInput
            message={message}
            setMessage={setMessage}
            sendMessage={sendMessage}
          />
        </div>
      )}
    </div>
  );
}