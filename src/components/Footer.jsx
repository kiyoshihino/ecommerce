import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer section-padding pb-2">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <h2 className="logo text-gradient-primary">AART Digital</h2>
            <p className="footer-desc">
              Agência premium focada na criação de e-commerces de alta conversão. Transformamos tecnologia em lucro para o seu negócio.
            </p>
          </div>
          
          <div className="footer-links-wrapper">
            <div className="footer-col">
              <h4>Navegação</h4>
              <a href="#home">Início</a>
              <a href="#problema">O Problema</a>
              <a href="#beneficios">Metodologia</a>
              <a href="#faq">Dúvidas Frequentes</a>
            </div>
            
            <div className="footer-col">
              <h4>Contato</h4>
              <a href="https://wa.me/5543999226711?text=Ol%C3%A1%2C%20quero%20ter%20minha%20pr%C3%B3pria%20%2Aloja%20online%2A%2C%20pode%20me%20ajudar%3F" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href="mailto:contato@aartdigital.com">contato@aartdigital.com</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} AART Digital. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
