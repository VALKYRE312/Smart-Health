import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Component from "./Component"; // ✅ Landing Page
import Chatbot from "./components/Chatbot";
import About from "./components/About.jsx";

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Component />} />

          {/* Chatbot Page */}
          <Route path="/chatbot" element={<Chatbot />} />

          {/* About Page */}
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
