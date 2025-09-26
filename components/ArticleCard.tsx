
import React from 'react';
import { Link } from 'react-router-dom';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <div className="bg-slate-800/60 rounded-lg overflow-hidden border border-slate-700 shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="p-6 flex-grow">
        <p className="text-sm text-cyan-400 mb-2">{article.category} &bull; {article.publishDate}</p>
        <h3 className="text-xl font-bold mb-3 text-white">
          <Link to={`/articles/${article.slug}`} className="hover:text-cyan-400 transition-colors duration-200">
            {article.title}
          </Link>
        </h3>
        <p className="text-gray-400 leading-relaxed">{article.intro}</p>
      </div>
      <div className="p-6 bg-slate-800/80 mt-auto">
        <Link to={`/articles/${article.slug}`} className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors duration-200">
          Ler Mais &rarr;
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
