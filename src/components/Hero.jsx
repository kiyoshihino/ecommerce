import React from 'react';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-elements">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>
      
      <div className="container hero-container relative">
        <div className="hero-content animate-slide-up">
          <div className="badge glass-card">
            <span className="text-gradient-primary">Acelere seu Faturamento</span>
          </div>
          
          <h1>
            Transforme sua Loja em uma <br/>
            <span className="text-gradient">Máquina de Vendas</span>
          </h1>
          
          <p className="hero-subtitle delay-100 animate-slide-up">
            Design premium, velocidade extrema e checkout focado em conversão.
            Pare de perder clientes para a concorrência por causa de uma loja genérica.
          </p>
          
          <div className="hero-cta delay-200 animate-slide-up">
            <a href="#contato" className="btn btn-primary btn-lg">
              Falar com um Especialista <ArrowRight size={20} />
            </a>
            <p className="cta-note">Sem compromisso. Atendimento focado no seu ROI.</p>
          </div>
        </div>

        <div className="hero-visual delay-300 animate-fade-in relative z-10">
          <div className="mockup-placeholder glass-card">
            {/* CSS placeholder for an impressive abstract tech visual */}
            <div className="dashboard-skeleton">
              <div className="skel-header"></div>
              <div className="skel-body">
                <div className="skel-sidebar"></div>
                <div className="skel-main">
                  <div className="skel-card bg-pulse"></div>
                  <div className="skel-card bg-pulse delay-100"></div>
                  <div className="skel-card bg-pulse delay-200"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
