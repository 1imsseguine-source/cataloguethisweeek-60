
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-800/50 border-t border-slate-700 mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-gray-400">
        <p>&copy; {currentYear} Cataloguethisweek – Todos os direitos reservados</p>
      </div>
    </footer>
  );
};

export default Footer;
