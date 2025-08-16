import { Route, Routes } from "react-router-dom";
import { useSocketConnection } from "./hooks";

// import CodeEditor from "./components/CodeEditor";
import ScreenShareComponent from "./components/ScreenShare";
import ScreenViewerComponent from "./components/ScreenViewer";
import Homepage from "./page/Hompage";
import Editor from "./page/Editor";

import { Header } from "./components/index";

function App() {
  useSocketConnection();

  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/editor" element={<Editor />} />
        {/* <Route path="/screen-share" element={<ScreenShareComponent />} />
        <Route path="/screen-view/:roomId" element={<ScreenViewerComponent />} /> */}
      </Routes>
    </>
  )
}

export default App;