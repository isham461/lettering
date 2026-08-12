import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LightboxModal from './components/LightboxModal';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function MainPortfolio() {
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  return (
    <div className="min-h-screen bg-charcoal-950 text-white relative font-sans">
      <Navbar />

      <main>
        <Hero />
        <Gallery 
          onSelectArtwork={(art) => setSelectedArtwork(art)}
        />
        <About />
        <Contact />
      </main>

      <Footer />

      {/* Lightbox Fullscreen Artwork Viewer */}
      <LightboxModal 
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPortfolio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
