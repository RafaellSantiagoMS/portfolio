import { Link } from 'react-router-dom';
import { FaGithub, FaEnvelope, FaPhone, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center">
            
            <div className="flex justify-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
                <span className="text-white font-bold text-3xl">RS</span>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-gray-800 dark:text-white mb-6 leading-tight">
              Olá, eu sou <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Rafaell Santiago</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
              <span className="font-semibold text-blue-600 dark:text-blue-400">Desenvolvedor Web Front End</span> 
            </p>
            
            <div className="flex items-center justify-center gap-4 mb-8 text-gray-600 dark:text-gray-400">
              <FaMapMarkerAlt className="text-red-500" />
              <span>Taboão da Serra, São Paulo</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link 
                to="/projects" 
                className="group bg-gray-900 hover:bg-black dark:bg-gray-800 dark:hover:bg-gray-700 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-3"
              >
                Ver Meus Projetos
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              <Link 
                to="/contact" 
                className="group border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
              >
                Entrar em Contato
              </Link>
            </div>

            <div className="flex justify-center space-x-6">
              <a 
                href="https://github.com/RafaellSantiagoMS" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                <FaGithub size={24} />
              </a>
              
              <a 
                href="mailto:rafaellsantiagoms@gmail.com"
                className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                <FaEnvelope size={24} />
              </a>
              
              <a 
                href="tel:+5511982484334"
                className="p-4 bg-gray-100 dark:bg-gray-800 rounded-2xl text-gray-600 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 shadow-md hover:shadow-lg"
              >
                <FaPhone size={24} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
              Meu Objetivo
            </h2>
          </div>
          
          <div className="bg-white dark:bg-gray-700 rounded-3xl p-8 shadow-lg">
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed text-center">
              Como <span className="font-semibold text-blue-600 dark:text-blue-400">Desenvolvedor Web Front End</span>, 
              meu objetivo é aplicar minha experiência e conhecimento em tecnologias para criar 
              soluções web inovadoras e detalhadas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}