import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaPhone } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          <div className="text-gray-600 dark:text-gray-400 text-center md:text-left">
            © {new Date().getFullYear()} Rafaell Santiago.
          </div>

          <div className="flex space-x-6">
            <a 
              href="https://github.com/RafaellSantiagoMS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors transform hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a 
              href="mailto:rafaellsantiagoms@gmail.com"
              className="text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors transform hover:scale-110"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
            <a 
              href="tel:+5511982484334"
              className="text-gray-600 dark:text-gray-400 hover:text-green-500 transition-colors transform hover:scale-110"
              aria-label="Telefone"
            >
              <FaPhone size={20} />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}