const express = require("express");
const http = require("http");
const cors = require("cors");

require("dotenv").config();

const routes = require("./routes/orderRoutes");
const startEventListener = require("./listener/eventListener");
const {
  initializeWebSocket,
} = require("./websocket/websocket");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

const server = http.createServer(app);

initializeWebSocket(server);

startEventListener();

server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});