
import { Routes, Route } from 'react-router-dom'
import React, { useState, useEffect } from 'react';
import './index.css';
import Home from './pages/Home'
import Agency from './pages/Agency'
import Projects from './pages/Projects'
import NavBar from './components/navigaions/NavBar'
import FullScreenNav from './components/navigaions/FullScreenNav'

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const handleLoad = () => setLoading(false);

  window.addEventListener('load', handleLoad);

  const safetyTimer = setTimeout(() => {
    setLoading(false);
  }, 8000);

  return () => {
    window.removeEventListener('load', handleLoad);
    clearTimeout(safetyTimer);
  };
}, []);

  return (
    <>
      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <h2>Loading...</h2>
        </div>
      ) : (
        <div className='app'>
          <FullScreenNav />
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/agency" element={<Agency />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </div>
      )}
    </>
  )
}

export default App;