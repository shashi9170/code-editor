// src/hooks/useSocket.js
import { useEffect } from 'react';
import { codeEditorSocket, screenShareSocket } from '../services/index.js';

export const useSocketConnection = () => {
  useEffect(() => {
    // Connect code editor socket if not connected
    if (!codeEditorSocket.connected) {
      codeEditorSocket.connect();
    }

    // Connect screen share socket if not connected
    if (!screenShareSocket.connected) {
      screenShareSocket.connect();
    }

    // Log connection for both sockets
    codeEditorSocket.on('connect', () => {
      console.log('Code Editor Socket connected:', codeEditorSocket.id);
    });

    screenShareSocket.on('connect', () => {
      console.log('Screen Share Socket connected:', screenShareSocket.id);
    });

    // Cleanup function to disconnect both sockets on unmount
    return () => {
      codeEditorSocket.disconnect();
      screenShareSocket.disconnect();
    };
  }, []);
};
