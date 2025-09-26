
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const linkClasses = "px-4 py-2 text-gray-300 hover:text-white hover:bg-slate-700 rounded-md transition-colors duration-300";
  const activeLinkClasses = "bg-cyan-600 text-white";

  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-slate-900/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-extrabold text-white">
              Cataloguethisweek <span className="text-cyan-400">Blog</span>
            </NavLink>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Início</NavLink>
              <NavLink to="/offers" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Ofertas</NavLink>
              <NavLink to="/about" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Sobre</NavLink>
              <NavLink to="/country" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>País</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Contacto</NavLink>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-cyan-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Abrir menu principal</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" className={({ isActive }) => `block ${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Início</NavLink>
            <NavLink to="/offers" className={({ isActive }) => `block ${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Ofertas</NavLink>
            <NavLink to="/about" className={({ isActive }) => `block ${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Sobre</NavLink>
            <NavLink to="/country" className={({ isActive }) => `block ${linkClasses} ${isActive ? activeLinkClasses : ''}`}>País</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `block ${linkClasses} ${isActive ? activeLinkClasses : ''}`}>Contacto</NavLink>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
