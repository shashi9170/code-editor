import { Route, Routes } from "react-router-dom";
import { useSocketConnection } from "./hooks";

import CodeEditor from "./components/CodeEditor";
import ScreenShareComponent from "./components/ScreenShare";
import ScreenViewerComponent from "./components/ScreenViewer";

function App() {
  useSocketConnection();

  return (
    <>
      <Routes>
        <Route path="/" element={<CodeEditor />} />
        <Route path="/screen-share" element={<ScreenShareComponent />} />
        <Route path="/screen-view/:roomId" element={<ScreenViewerComponent />} />
      </Routes>
    </>
  )
}

export default App