import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import './CTA.css';

const CTA = () => {
  const benefits = [
    "Design Exclusivo e Premium",
    "Carregamento Ultra Rápido",
    "Checkout de Alta Conversão",
    "Suporte Especializado"
  ];

  return (
    <section className="cta section-padding" id="contato">
      <div className="container">
        <div className="cta-box glass-card animate-slide-up">
          <div className="cta-content">
            <h2 className="title-md">
              Chegou a hora de ter uma loja que <br/>
              <span className="text-gradient">vende por você.</span>
            </h2>
            <p className="subtitle text-white">
              Deixe a parte técnica conosco e foque no que importa: escalar o seu faturamento.
            </p>
            
            <div className="cta-benefits">
              {benefits.map((benefit, index) => (
                <div key={index} className="benefit-item">
                  <CheckCircle2 size={20} className="text-primary" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="cta-action">
              <a href="https://wa.me/5543999226711?text=Ol%C3%A1%2C%20quero%20ter%20minha%20pr%C3%B3pria%20*loja%20online*%2C%20pode%20me%20ajudar%3F" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg pulse-glow">
                Falar com a AART Digital <ArrowRight size={20} />
              </a>
              <p className="cta-guarantee">Resposta rápida e atendimento consultivo.</p>
            </div>
          </div>
          
          <div className="cta-visual">
            <div className="cta-glow"></div>
            {/* Abstract visual element */}
            <div className="abstract-circle circle-1"></div>
            <div className="abstract-circle circle-2"></div>
            <div className="abstract-circle circle-3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
