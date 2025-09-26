
import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../constants';

interface SidebarProps {
  currentArticleSlug?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ currentArticleSlug }) => {
  const latestArticles = articles.filter(a => a.slug !== currentArticleSlug).slice(0, 5);

  return (
    <aside className="lg:w-1/3 lg:pl-8 space-y-8">
      <div className="bg-slate-800/60 rounded-lg p-6 shadow-md border border-slate-700">
        <h3 className="text-xl font-bold text-cyan-400 mb-4 border-b border-slate-600 pb-2">Últimas Ofertas</h3>
        <ul className="space-y-3">
          {latestArticles.map(article => (
            <li key={article.slug}>
              <Link to={`/articles/${article.slug}`} className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-lg p-6 text-white text-center shadow-lg">
        <h3 className="text-lg font-semibold mb-2">Não Perca!</h3>
        <p>Consulte as melhores ofertas de supermercado atualizadas todas as semanas em <a href="https://cataloguethisweek.com" target="_blank" rel="noopener noreferrer" className="font-bold underline hover:text-yellow-300">cataloguethisweek.com</a>.</p>
      </div>
    </aside>
  );
};

export default Sidebar;
