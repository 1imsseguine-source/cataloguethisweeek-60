
import React from 'react';
import { Helmet } from 'react-helmet-async';

const ContactPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Contacto - Cataloguethisweek Blog</title>
        <meta name="description" content="Entre em contacto connosco. Envie-nos as suas questões, sugestões ou feedback." />
      </Helmet>
      <div className="max-w-4xl mx-auto bg-slate-800/50 p-8 rounded-lg border border-slate-700">
        <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-6 border-b-2 border-cyan-500 pb-3">Entre em Contacto</h1>
        <div className="prose prose-invert lg:prose-xl max-w-none text-gray-300 space-y-4">
          <p>
            Agradecemos o seu feedback e estamos aqui para ajudar. Se tiver alguma questão sobre o nosso site, sugestões de lojas que gostaria de ver, ou se encontrou um problema, não hesite em contactar-nos.
          </p>
          <p>
            A melhor forma de nos contactar é através do formulário de contacto no nosso site principal:
          </p>
          <div className="text-center py-4">
            <a 
              href="https://cataloguethisweek.com/contact" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-block bg-cyan-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-cyan-700 transition-colors duration-300"
            >
              Ir para a Página de Contacto
            </a>
          </div>
          <p>
            A sua opinião é muito importante para nós e ajuda-nos a melhorar o nosso serviço. Esforçamo-nos por responder a todas as mensagens o mais rapidamente possível.
          </p>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
