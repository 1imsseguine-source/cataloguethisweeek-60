
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OffersPage from './pages/OffersPage';
import AboutPage from './pages/AboutPage';
import CountryPage from './pages/CountryPage';
import ContactPage from './pages/ContactPage';
import Header from './components/Header';
import Footer from './components/Footer';
import { articles } from './constants';
import ArticlePage from './pages/ArticlePage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-slate-900 text-gray-300 min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/country" element={<CountryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {articles.map((article) => (
               <Route 
                key={article.slug} 
                path={`/articles/${article.slug}`} 
                element={<ArticlePage article={article} />} 
              />
            ))}
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
