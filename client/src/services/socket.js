import { io } from "socket.io-client";
import { SOCKET_URL } from "../config/index.js";


export const screenShareSocket = io(`${SOCKET_URL}/screen`, {
    transports: ['websocket'],
    autoConnect: false,
});


export const codeEditorSocket = io(`${SOCKET_URL}/code`, {
    transports: ['websocket'],
    autoConnect: false,
});