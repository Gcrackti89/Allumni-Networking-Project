import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

// Placeholder components (will implement them one by one)
import Dashboard from './pages/Dashboard';
import Networking from './pages/Networking';
import Jobs from './pages/Jobs';
import Donations from './pages/Donations';
import Events from './pages/Events';
import Stories from './pages/Stories';
import Feedback from './pages/Feedback';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
        <Route path="/networking" element={<Layout><Networking /></Layout>} />
        <Route path="/jobs" element={<Layout><Jobs /></Layout>} />
        <Route path="/donations" element={<Layout><Donations /></Layout>} />
        <Route path="/events" element={<Layout><Events /></Layout>} />
        <Route path="/stories" element={<Layout><Stories /></Layout>} />
        <Route path="/feedback" element={<Layout><Feedback /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
