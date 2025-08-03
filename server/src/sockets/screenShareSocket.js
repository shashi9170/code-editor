// src/sockets/screenShareSocket.js
import { getIo } from "../config/index.js";

export const screenShareSocket = () => {
  const io = getIo();

  // Use a custom namespace for screen sharing
  const screenNamespace = io.of("/screen");

  screenNamespace.on("connection", (socket) => {
    console.log(`[SCREEN] Client connected: ${socket.id}`);

    // Join a specific room
    socket.on("join-room", (roomId) => {
      if (!roomId) return;
      socket.join(roomId);
      console.log(`[SCREEN] ${socket.id} joined room: ${roomId}`);
      socket.to(roomId).emit("user-joined", { socketId: socket.id });
    });

    // Relay WebRTC offer
    socket.on("offer", ({ roomId, offer }) => {
      if (!roomId || !offer) return;
      socket.to(roomId).emit("offer", {
        offer,
        from: socket.id,
      });
    });

    // Relay WebRTC answer
    socket.on("answer", ({ roomId, answer }) => {
      if (!roomId || !answer) return;
      socket.to(roomId).emit("answer", {
        answer,
        from: socket.id,
      });
    });

    // Relay ICE candidates
    socket.on("ice-candidate", ({ roomId, candidate }) => {
      if (!roomId || !candidate) return;
      socket.to(roomId).emit("ice-candidate", {
        candidate,
        from: socket.id,
      });
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log(`[SCREEN] Client disconnected: ${socket.id}`);
      // Optional: notify room members or cleanup
    });
  });
};