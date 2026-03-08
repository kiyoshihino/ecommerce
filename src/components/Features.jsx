import React from 'react';
import { AlertTriangle, Clock, TrendingDown } from 'lucide-react';
import './Features.css';

const Features = () => {
  const problems = [
    {
      icon: <AlertTriangle size={32} className="text-danger" />,
      title: 'Design Amador e Genérico',
      desc: 'Mais de 60% dos clientes julgam a credibilidade da sua loja pelo design. Themes gratuitos e genéricos afastam quem quer comprar.'
    },
    {
      icon: <Clock size={32} className="text-danger" />,
      title: 'Lentidão no Carregamento',
      desc: 'Cada segundo extra de carregamento derruba sua conversão em 20%. Clientes impacientes compram na concorrência.'
    },
    {
      icon: <TrendingDown size={32} className="text-danger" />,
      title: 'Checkout Confuso e Inseguro',
      desc: 'Redirecionamentos estranhos e formulários longos geram abandono de carrinho gigantesco. O dinheiro fica na mesa.'
    }
  ];

  return (
    <section className="features section-padding" id="problema">
      <div className="container">
        <div className="section-header text-center animate-slide-up">
          <h2 className="title-md">Por que <span className="text-gradient">muitas lojas não vendem?</span></h2>
          <p className="subtitle">Lojas construídas em plataformas engessadas ou por amadores sofrem das mesmas <strong className="text-white">doenças invisíveis</strong> que matam o ROI.</p>
        </div>

        <div className="features-grid">
          {problems.map((prob, index) => (
            <div className="glass-card problem-card animate-slide-up" style={{ animationDelay: `${index * 150}ms` }} key={index}>
              <div className="icon-wrapper">
                {prob.icon}
              </div>
              <h3 className="card-title">{prob.title}</h3>
              <p className="card-desc">{prob.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
