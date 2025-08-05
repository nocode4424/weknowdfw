import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import FeaturedAreas from './components/FeaturedAreas';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FooterEnhanced from './components/FooterEnhanced';
import ContactPageEnhanced from './pages/ContactPageEnhanced';
import PrivacyPage from './pages/PrivacyPage';

const HomePage = () => (
  <>
    <Header />
    <Hero />
    <Services />
    <FeaturedAreas />
    <About />
    <Testimonials />
    <Contact />
    <FooterEnhanced />
  </>
);
function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/contact" element={<ContactPageEnhanced />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;