const express = require("express");
const http = require("http");
const cors = require("cors");
require("dotenv").config();

const roomRoutes = require("./routes/roomRoutes");
const socketHandler = require("./socket/socketHandler");
const corsOptions = require("./config/corsConfig");

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/rooms", roomRoutes);

const server = http.createServer(app);

// Socket Setup
socketHandler(server);

const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
