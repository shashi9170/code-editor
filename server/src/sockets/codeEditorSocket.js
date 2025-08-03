import { getIo } from "../config/index.js";

export const codeEditorSocket = () => {
    const io = getIo();

    const codeEditor = io.of('/code');

    codeEditor.on("connection", (socket) => {
        console.log("New client connected code editor:", socket.id);

        socket.on("join-room", (roomId) => {
            socket.join(roomId);
            console.log(`Client ${socket.id} joined room: ${roomId}`);
        });
      
        socket.on("leave-room", (roomId) => {
            socket.leave(roomId);
            console.log(`Client ${socket.id} left room: ${roomId}`);
        });
      
        socket.on("code-change", ({ groupId, newCode }) => {
            console.log(newCode);
            socket.to(groupId).emit("code-change", newCode);
        });

        socket.on("selection-change", ({ groupId, selection }) => {
            console.log("Selection change in room", groupId, selection);
            socket.to(groupId).emit("selection-change", selection);
        });
      
        socket.on("disconnect", () => {
            console.log("Client disconnected:", socket.id);
        });
    });
};