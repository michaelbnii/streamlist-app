import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import the components we made
import Navbar from './components/Navbar';
import StreamList from './components/StreamList';
import Movies from './pages/movies';
import Cart from './pages/cart';
import About from './pages/about';

// Import our CSS
import './App.css';

function App() {
  return (
    <Router>
      {/* The Navbar stays OUTSIDE the Routes so it shows up on every page */}
      <Navbar />

      {/* The Routes section decides which page component to show based on the URL */}
      <Routes>
        <Route path="/" element={<StreamList />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;