import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./styles/variables.css";

// Page Imports
import Home from "./pages/Home/Home";
import Packages from "./pages/Packages/Packages";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/about" element={<About />} />
        
        {/* 2. Uncomment this route */}
        <Route path="/contact" element={<Contact />} />
        
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;