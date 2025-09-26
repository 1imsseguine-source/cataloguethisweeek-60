
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const OffersPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Ofertas - Cataloguethisweek Blog</title>
        <meta name="description" content="Saiba mais sobre os tipos de ofertas, folhetos semanais e catálogos que pode encontrar no nosso site principal, Cataloguethisweek.com." />
      </Helmet>
      <div className="max-w-4xl mx-auto bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 border-b-2 border-cyan-500 pb-3">As Nossas Ofertas</h1>
        <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 space-y-4">
          <p>
            No <a href="https://cataloguethisweek.com" className="text-cyan-400 hover:underline">Cataloguethisweek.com</a>, dedicamo-nos a encontrar as melhores e mais recentes ofertas de uma vasta gama de supermercados e retalhistas. A nossa plataforma foi concebida para tornar a sua experiência de compra mais fácil e económica.
          </p>
          <h2 className="text-2xl font-bold text-white">O que pode encontrar:</h2>
          <ul>
            <li><strong>Folheto Semanal:</strong> Mergulhe nos folhetos digitais dos seus supermercados favoritos. Planeie as suas compras com antecedência para maximizar a poupança.</li>
            <li><strong>Catálogo Desta Semana:</strong> Explore catálogos detalhados com promoções especiais, ofertas sazonais e descontos por tempo limitado.</li>
            <li><strong>Promoções Desta Semana:</strong> Uma visão geral rápida das melhores pechinchas disponíveis agora, desde produtos frescos a eletrónicos.</li>
            <li><strong>Ofertas Específicas de Lojas:</strong> Procurando as últimas <a href="https://cataloguethisweek.com/category/uk/lidl-offers-this-week/" className="text-cyan-400 hover:underline">ofertas do Lidl</a> ou as <a href="https://cataloguethisweek.com/category/za/makro-specials-this-week/" className="text-cyan-400 hover:underline">promoções da Makro</a>? Nós temos tudo organizado por loja para sua conveniência.</li>
          </ul>
          <p>
            O nosso objetivo é ser o seu destino único para poupanças. Antes de ir às compras, visite sempre o nosso site principal para garantir que não perde nenhuma oferta fantástica.
          </p>
          <div className="text-center pt-6">
            <Link to="/" className="bg-cyan-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-cyan-700 transition-colors duration-300">
              Ver Todos os Artigos
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default OffersPage;
