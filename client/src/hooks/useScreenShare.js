// src/hooks/useScreenShare.js
import { useEffect, useRef, useState } from "react";
import { screenShareSocket } from "../services/index.js";

export const useScreenShare = () => {
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnection = useRef(null);
  const [isSharing, setIsSharing] = useState(false);
  const screenStreamRef = useRef(null);

  useEffect(() => {
    peerConnection.current = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    // ICE Candidate exchange
    peerConnection.current.onicecandidate = (event) => {
      if (event.candidate) {
        screenShareSocket.emit("ice-candidate", event.candidate);
      }
    };

    // When remote stream is received
    peerConnection.current.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    // Handle incoming offer/answer
    screenShareSocket.on("offer", async (offer) => {
      await peerConnection.current.setRemoteDescription(new RTCSessionDescription(offer));
      const answer = await peerConnection.current.createAnswer();
      await peerConnection.current.setLocalDescription(answer);
      screenShareSocket.emit("answer", answer);
    });

    screenShareSocket.on("answer", async (answer) => {
      await peerConnection.current.setRemoteDescription(new RTCSessionDescription(answer));
    });

    screenShareSocket.on("ice-candidate", async (candidate) => {
      try {
        await peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (error) {
        console.error("Error adding ICE candidate:", error);
      }
    });

    return () => {
      screenShareSocket.disconnect();
    };
  }, []);

  const startScreenShare = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });

      screenStreamRef.current = stream;

      // Show stream locally
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Add stream to WebRTC
      stream.getTracks().forEach((track) => {
        peerConnection.current.addTrack(track, stream);
      });

      // Create and send offer
      const offer = await peerConnection.current.createOffer();
      await peerConnection.current.setLocalDescription(offer);
      screenShareSocket.emit("offer", offer);

      setIsSharing(true);
    } catch (error) {
      console.error("Error starting screen share:", error);
    }
  };

  const stopScreenShare = () => {
    screenStreamRef.current?.getTracks().forEach((track) => track.stop());
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
    setIsSharing(false);
  };

  return {
    localVideoRef,
    remoteVideoRef,
    isSharing,
    startScreenShare,
    stopScreenShare,
  };
};