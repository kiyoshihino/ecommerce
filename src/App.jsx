import React from 'react';
import './App.css'; // Emptied out
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Objections from './components/Objections';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <Features />
        <Objections />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
