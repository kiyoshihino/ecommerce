import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: "Qualificação: A loja é entregue pronta para vender?",
      a: "Sim. Entregamos a loja online configurada, com os primeiros produtos cadastrados (conforme pacote), meios de pagamento integrados e layout focado em conversão. Ao receber as chaves, você já pode começar a vender."
    },
    {
      q: "Vou precisar pagar mensalidades altas?",
      a: "Nossa precificação para a criação é transparente. Os únicos custos fixos posteriores serão a hospedagem/domínio e as taxas normais da plataforma escolhida (como Shopify ou WooCommerce), que discutimos previamente na consultoria."
    },
    {
      q: "O design vai funcionar bem no celular?",
      a: "Absolutamente. Mais de 70% das compras ocorrem em dispositivos móveis. Nossa abordagem é Mobile First, garantindo que a experiência no celular seja extremamente fluida e rápida."
    },
    {
      q: "E se eu precisar de suporte depois?",
      a: "Oferecemos um período de garantia técnica e suporte após a entrega do projeto. Caso deseje melhorias contínuas, também temos planos de manutenção ou tráfego pago para escalar seus resultados."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq section-padding" id="faq">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="title-md">Dúvidas Frequentes</h2>
          <p className="subtitle">Tudo às claras para você dar o próximo passo com segurança.</p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item glass-card ${openIndex === index ? 'open' : ''}`}
            >
              <button 
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span className="faq-q-text">{faq.q}</span>
                <ChevronDown className={`faq-icon ${openIndex === index ? 'rotate' : ''}`} size={20} />
              </button>
              
              <div 
                className="faq-answer-wrapper" 
                style={{ 
                  maxHeight: openIndex === index ? '200px' : '0',
                  opacity: openIndex === index ? 1 : 0
                }}
              >
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
