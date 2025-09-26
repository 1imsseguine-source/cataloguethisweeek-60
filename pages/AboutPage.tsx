
import React from 'react';
import { Helmet } from 'react-helmet-async';

const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Sobre Nós - Cataloguethisweek Blog</title>
        <meta name="description" content="Conheça a nossa missão de ajudar os consumidores a poupar tempo e dinheiro, fornecendo um acesso fácil aos folhetos e catálogos de supermercados." />
      </Helmet>
      <div className="max-w-4xl mx-auto bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 border-b-2 border-cyan-500 pb-3">Sobre o Cataloguethisweek</h1>
        <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 space-y-4">
          <p>
            O Cataloguethisweek nasceu de uma ideia simples: tornar a poupança em compras de supermercado acessível a todos. Num mundo agitado, encontrar tempo para procurar as melhores ofertas pode ser um desafio. A nossa plataforma resolve esse problema, agregando os folhetos semanais, catálogos e promoções dos principais supermercados num só lugar.
          </p>
          <p>
            A nossa missão é capacitá-lo com informação clara e atualizada, para que possa tomar decisões de compra inteligentes. Acreditamos que todos merecem ter acesso a produtos de qualidade a preços justos. Ao fornecer uma interface fácil de usar e uma vasta cobertura de lojas e países, esforçamo-nos por ser uma ferramenta indispensável no seu planeamento de compras.
          </p>
          <p>
            Este blog complementa o nosso site principal, oferecendo dicas de poupança, destaques de ofertas, e guias detalhados sobre como aproveitar ao máximo as promoções de cada loja. Obrigado por se juntar à nossa comunidade de compradores inteligentes!
          </p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;
