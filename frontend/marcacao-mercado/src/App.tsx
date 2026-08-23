import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Indicator from "./pages/Indicator";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/indicator/:key" element={<Indicator />} />
      </Routes>
    </div>
  );
}

export default App;
