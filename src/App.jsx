import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';

import TacoLoader from './components/TacoLoader';
import Footer from './components/Footer';
import About from './pages/About';
import ScrollToTop from './components/ScrollToTop';
import Timeline from './components/Timeline';
import RestaurantApp from './components/RestaurantApp';
import Contact from './pages/Contact';
import Hiring from './pages/Hiring';
import FranchiseForm from './pages/FranchiseForm';
import Location from './pages/Location';
import CateringMenu from './pages/CateringMenu';
import Rewards from './pages/Rewards';
import News from './pages/News';

import Blog from './pages/Blog';
import Mex404 from './components/Mex404';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set a timer for 2 seconds (2000ms)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Cleanup timer if component unmounts
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <>
      <div className='loaderDiv'>
        <img src="./taco logo.gif" />
      </div>
    </>;
  }

  return (
    <div className="cfx-app-wrapper">
      <Header />

      <ScrollToTop />

      <main className="cfx-main-content">
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<Timeline />} />
          <Route path="/menu" element={<RestaurantApp />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/catering" element={<CateringMenu />} />
          <Route path="/hiring" element={<Hiring />} />
          <Route path="/franchising" element={<FranchiseForm />} />
          <Route path="/locations" element={<Location />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/news" element={<News />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="*" element={<Mex404 />} />
      
        </Routes>
      </main>

      <Footer />

    </div>
  );
}