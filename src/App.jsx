import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

// Shared components
import { ChatModalProvider } from './Components/ChatModal.jsx';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';

// Pages
import LandingPage from './Components/LandingPage.jsx';
import Models from './Components/Models.jsx';
import Features from './Components/Features.jsx';
import Technology from './Components/Technology.jsx';
import Pricing from './Components/Pricing.jsx';
import AboutUs from './Components/AboutUs.jsx';
import Contact from './Components/Contact.jsx';
import Blog from './Components/Blog.jsx';
import Careers from './Components/Careers.jsx';
import Security from './Components/Security.jsx';
import Privacy from './Components/Privacy.jsx';
import Terms from './Components/Terms.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

const App = () => {
  return (
    <ChatModalProvider>
      <ScrollToTop />
      <Navbar />
      <main className="page-wrapper">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/models" element={<Models />} />
          <Route path="/services" element={<Navigate to="/models" replace />} />
          <Route path="/features" element={<Features />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/security" element={<Security />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          {/* Legacy auth/dashboard routes from the old concept */}
          <Route path="/Demo" element={<Navigate to="/" replace />} />
          <Route path="/get-started" element={<Navigate to="/" replace />} />
          <Route path="/Dashboard" element={<Navigate to="/" replace />} />
          <Route path="/admin_dashboard" element={<Navigate to="/" replace />} />
          {/* Fallback */}
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </main>
      <Footer />
    </ChatModalProvider>
  );
};

export default App;
