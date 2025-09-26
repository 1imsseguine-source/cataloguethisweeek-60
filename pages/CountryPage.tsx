
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const CountryPage: React.FC = () => {
  const countries = [
    { name: 'Reino Unido', flag: '🇬🇧', sample: 'Aldi Offers This Week', link: '/articles/uk-aldi-offers-this-week' },
    { name: 'África do Sul', flag: '🇿🇦', sample: 'Makro Specials This Week', link: '/articles/za-makro-specials-this-week' },
    { name: 'Estados Unidos', flag: '🇺🇸', sample: 'Walmart Flyer', link: '/' },
    { name: 'Alemanha', flag: '🇩🇪', sample: 'Rewe Prospekt', link: '/' },
    { name: 'Canadá', flag: '🇨🇦', sample: 'Weekly Flyer', link: '/' },
    { name: 'Austrália', flag: '🇦🇺', sample: 'Coles Catalogue', link: '/' },
  ];

  return (
    <>
      <Helmet>
        <title>Países - Cataloguethisweek Blog</title>
        <meta name="description" content="Explore os países que cobrimos, incluindo Reino Unido, África do Sul, EUA, Alemanha e mais. Encontre ofertas de supermercado locais." />
      </Helmet>
      <div className="max-w-4xl mx-auto bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 border-b-2 border-cyan-500 pb-3">Cobertura Global de Ofertas</h1>
        <p className="text-lg text-gray-300 mb-8">
          Estamos constantemente a expandir a nossa cobertura para lhe trazer as melhores ofertas de todo o mundo. Aqui estão alguns dos países que cobrimos atualmente.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {countries.map(country => (
            <div key={country.name} className="bg-slate-800 p-6 rounded-lg border border-slate-700 hover:border-cyan-500 transition-colors duration-300">
              <h2 className="text-2xl font-bold text-white mb-2">{country.flag} {country.name}</h2>
              <p className="text-gray-400">Exemplo: <Link to={country.link} className="text-cyan-400 hover:underline">{country.sample}</Link></p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default CountryPage;
