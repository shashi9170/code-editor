// src/components/ScreenShareComponent.jsx
import React from "react";
import { useScreenShare } from "../hooks/index.js";

const ScreenShareComponent = () => {
  const {
    localVideoRef,
    remoteVideoRef,
    isSharing,
    startScreenShare,
    stopScreenShare,
  } = useScreenShare();

  return (
    <div className="p-4 flex flex-col items-center gap-6">
      <div>
        <h2 className="font-semibold mb-2">Your Shared Screen</h2>
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          style={{ width: "500px", border: "2px solid green" }}
        />
      </div>

      <div>
        <h2 className="font-semibold mb-2">Viewer's Screen</h2>
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          style={{ width: "500px", border: "2px solid blue" }}
        />
      </div>

      <div className="mt-4">
        {isSharing ? (
          <button
            onClick={stopScreenShare}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Stop Sharing
          </button>
        ) : (
          <button
            onClick={startScreenShare}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Start Screen Share
          </button>
        )}
      </div>
    </div>
  );
};

export default ScreenShareComponent;