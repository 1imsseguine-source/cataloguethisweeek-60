
import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Article } from '../types';
import Sidebar from '../components/Sidebar';

interface ArticlePageProps {
  article: Article;
}

const ArticlePage: React.FC<ArticlePageProps> = ({ article }) => {
  const ArticleComponent = article.component;

  return (
    <HelmetProvider>
      <Helmet>
        <title>{`${article.title} - Cataloguethisweek Blog`}</title>
        <meta name="description" content={article.metaDescription} />
        <meta name="keywords" content={article.keywords} />
      </Helmet>
      <div className="flex flex-col lg:flex-row">
        <article className="lg:w-2/3 lg:pr-8">
          <div className="mb-8">
            <p className="text-cyan-400 font-semibold">{article.category}</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white my-2">{article.title}</h1>
            <p className="text-gray-400">Publicado em {article.publishDate}</p>
          </div>
          <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 prose-h2:text-white prose-h3:text-gray-200 prose-a:text-cyan-400 hover:prose-a:underline">
            <ArticleComponent />
          </div>
        </article>
        <Sidebar currentArticleSlug={article.slug} />
      </div>
    </HelmetProvider>
  );
};

export default ArticlePage;
