// src/components/ScreenViewerComponent.jsx
import React, { useEffect, useRef } from 'react';
import { screenShareSocket } from '../services/index.js';

const roomId = "interview-room-123"; // you can make this dynamic if needed

const ScreenViewerComponent = () => {
  const remoteVideoRef = useRef(null);
  const peerConnection = useRef(null);

  useEffect(() => {
    screenShareSocket.connect();

    screenShareSocket.emit('join-room', roomId);

    peerConnection.current = new RTCPeerConnection({
      iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    peerConnection.current.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    peerConnection.current.onicecandidate = (event) => {
      if (event.candidate) {
        screenShareSocket.emit('ice-candidate', {
          roomId,
          candidate: event.candidate,
        });
      }
    };

    screenShareSocket.on('offer', async ({ offer, from }) => {
      try {
        await peerConnection.current.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await peerConnection.current.createAnswer();
        await peerConnection.current.setLocalDescription(answer);

        screenShareSocket.emit('answer', {
          roomId,
          answer,
        });
      } catch (err) {
        console.error('Error handling offer:', err);
      }
    });

    screenShareSocket.on('ice-candidate', ({ candidate }) => {
      try {
        peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error('Error adding ICE candidate:', err);
      }
    });

    return () => {
      screenShareSocket.disconnect();
      peerConnection.current?.close();
    };
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-2">Viewer</h2>
      <video
        ref={remoteVideoRef}
        autoPlay
        playsInline
        style={{ width: "100%", border: "2px solid #333" }}
      />
    </div>
  );
};

export default ScreenViewerComponent;