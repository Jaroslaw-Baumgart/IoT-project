import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import MainPage from "./pages/MainPage";
import OutputManager from "./pages/OutputManager";
import RpyGraphs from "./pages/RpyGraphs";
import SensorGraphs from "./pages/SensorGraphs";
import SenseHatOverlay from "./pages/SenseHatOverlay";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/sense-hat-overlay" element={<SenseHatOverlay />} />
        <Route path="/sensor-graphs" element={<SensorGraphs />} />
        <Route path="/output-manager" element={<OutputManager />} />
        <Route path="/rpy-graphs" element={<RpyGraphs />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
