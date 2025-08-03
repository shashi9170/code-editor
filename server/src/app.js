import express from "express";
import http from "http";
import cors from "cors";


import { PORT, setUpSocket } from "./config/index.js";
import { screenShareSocket, codeEditorSocket } from "./sockets/index.js";


const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
    res.send("Screen Share Backend is running");
});


setUpSocket(server);
screenShareSocket();
codeEditorSocket();

server.listen(PORT, () => console.log(`Server is running at port no. ${PORT}`));
