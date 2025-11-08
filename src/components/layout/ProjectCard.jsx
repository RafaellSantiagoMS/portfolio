import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // ← IMPORT DO ROUTER

export default function ProjectCard({ project }) {
  return (
    <div className="group relative bg-gray-800/50 backdrop-blur-sm rounded-3xl overflow-hidden border border-gray-700 shadow-2xl transition-all duration-500 hover:scale-105 hover:shadow-purple-500/25">
        
      <Link to={`/projects/${project.id}`}>
        <div className="relative overflow-hidden">
          <img 
            src={project.image} 
            alt={`Captura de tela do projeto ${project.title}`}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          

          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
          
        </div>
      </Link>

      <div className="p-6">
        <Link to={`/projects/${project.id}`}>
          <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-purple-300 transition-colors">
            {project.title}
          </h3>
        </Link>
        
        <p className="text-gray-300 mb-4 line-clamp-3">
          {project.description}
        </p>

        <div className="mb-4">
          <span className="inline-block bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm">
            {project.category}
          </span>
        </div>


        <div className="flex justify-between items-center">
          <Link 
            to={`/projects/${project.id}`}
            className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
          >
            Ver Detalhes →
          </Link>
          

          <div className="flex gap-4">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}