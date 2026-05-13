import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoomChat from "./pages/RoomChat";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<RoomChat />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;