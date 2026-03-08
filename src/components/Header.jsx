import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled glass-card' : ''}`}>
      <div className="container header-container">
        <div className="logo text-gradient-primary">
          AART Digital
        </div>
        
        <nav className={`nav-links ${isMobileMenuOpen ? 'open glass-card' : ''}`}>
          <a href="#solucao" onClick={() => setIsMobileMenuOpen(false)}>Metodologia</a>
          <a href="#beneficios" onClick={() => setIsMobileMenuOpen(false)}>Benefícios</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>Dúvidas</a>
          <a href="#contato" className="btn btn-primary btn-sm" onClick={() => setIsMobileMenuOpen(false)}>Falar com Especialista</a>
        </nav>

        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Header;
