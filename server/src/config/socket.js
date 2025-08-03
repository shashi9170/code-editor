import { Server } from "socket.io";
import { CLIENT_URL } from "./env.js";

let io;

export const setUpSocket = (server) => {
    io = new Server(server, {
        cors: {
            origin: CLIENT_URL, 
            credentials: true,  
        },
    });

    console.log('✅ Socket.IO initialized');
};

export const getIo = () => {
    if (!io) {
        throw new Error("❌ Socket.io not initialized! Call setUpSocket(server) first.");
    }
    
    return io;
};