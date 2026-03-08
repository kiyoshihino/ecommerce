import React, { useState } from 'react';
import { Target, MonitorSmartphone, ShieldCheck, Zap } from 'lucide-react';
import './Objections.css';

const Objections = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      id: "roi",
      icon: <Target size={24} />,
      title: "Custa caro?",
      content: "Uma loja amadora custa vendas todos os dias. Nosso serviço é um investimento com foco em ROI. O design premium trabalha 24h por dia convertendo visitantes em clientes, pagando o investimento rapidamente."
    },
    {
      id: "controle",
      icon: <MonitorSmartphone size={24} />,
      title: "Fico preso a vocês?",
      content: "De forma alguma. Ao final do projeto, entregamos um painel administrativo intuitivo. Você terá 100% de controle para adicionar produtos, gerenciar estoque e processar pedidos sem precisar de nós."
    },
    {
      id: "risco",
      icon: <ShieldCheck size={24} />,
      title: "E se eu não gostar?",
      content: "Trabalhamos com etapas de aprovação de design. Você visualiza e aprova a estética antes de finalizarmos a loja. Além disso, oferecemos suporte premium pós-lançamento para garantir que tudo funcione com perfeição."
    },
    {
      id: "tempo",
      icon: <Zap size={24} />,
      title: "Demora muito?",
      content: "Temos um cronograma rigoroso. Sem enrolação. Sua loja entra no ar com máxima qualidade dentro do prazo estipulado no contrato, pronta para escalar suas vendas."
    }
  ];

  return (
    <section className="objections section-padding" id="beneficios">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="title-md">A Metodologia <span className="text-gradient">AART</span></h2>
          <p className="subtitle">Diferenciais que garantem que sua loja seja um ativo de vendas, e não apenas uma vitrine bonita.</p>
        </div>

        <div className="objections-layout">
          <div className="tabs-list">
            {tabs.map((tab, index) => (
              <button 
                key={index}
                className={`tab-btn glass-card ${activeTab === index ? 'active' : ''}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-title">{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="tab-content glass-card animate-fade-in">
            <h3 className="content-title text-gradient-primary">A Verdade:</h3>
            <p className="content-text">{tabs[activeTab].content}</p>
            <div className="content-decorative-glow"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Objections;
