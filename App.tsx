import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import DoubleSlit from './pages/DoubleSlit';
import Superposition from './pages/Superposition';
import Entanglement from './pages/Entanglement';

const AppContent: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-qdark text-slate-200 font-sans">
      <Navbar />
      <main className="flex-1 ml-20 md:ml-64 relative z-0 transition-all duration-300">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/double-slit" element={<DoubleSlit />} />
          <Route path="/superposition" element={<Superposition />} />
          <Route path="/entanglement" element={<Entanglement />} />
        </Routes>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;