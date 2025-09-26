
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { articles } from '../constants';
import ArticleCard from '../components/ArticleCard';

const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Início - Cataloguethisweek Blog</title>
        <meta name="description" content="A sua plataforma para descobrir as últimas Ofertas desta Semana. Encontre folhetos semanais e promoções de supermercados em vários países." />
      </Helmet>
      <div className="space-y-12">
        <section className="text-center bg-slate-800/50 p-8 rounded-lg border border-slate-700">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Bem-vindo ao Blog Cataloguethisweek</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            A sua fonte principal para descobrir as últimas <a href="https://cataloguethisweek.com" className="text-cyan-400 hover:underline">Ofertas desta Semana</a>. Nós compilamos o <a href="https://cataloguethisweek.com" className="text-cyan-400 hover:underline">folheto semanal</a> e o <a href="https://cataloguethisweek.com" className="text-cyan-400 hover:underline">catálogo desta semana</a> dos seus supermercados favoritos, ajudando-o a poupar tempo e dinheiro.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-white mb-8 text-center border-b-2 border-cyan-500 pb-3 inline-block mx-auto w-full">Artigos em Destaque</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map(article => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;
