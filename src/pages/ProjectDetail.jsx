import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaCode } from 'react-icons/fa';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const project = projectsData.find(p => p.id === parseInt(projectId));

 
  if (!project) {
    return (
      <div className="page-container">
        <div className="container mx-auto px-6 py-12 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Projeto não encontrado</h1>
          <Link 
            to="/projects" 
            className="text-blue-400 hover:text-blue-300"
          >
            Voltar para projetos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container mx-auto px-6 py-12 max-w-4xl">
        

        <Link 
          to="/projects" 
          className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 mb-8 transition-colors"
        >
          <FaArrowLeft />
          Voltar para Projetos
        </Link>


        <div className="content-card">
          <div className="flex flex-col lg:flex-row gap-8 items-start mb-8">
            <div className="lg:w-2/5">
              <img 
                src={project.image} 
                alt={`Captura de tela do projeto ${project.title}`}
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
            
            <div className="lg:w-3/5">
              <h1 className="text-4xl font-bold text-white mb-4">{project.title}</h1>
              <p className="text-gray-300 text-lg mb-6">{project.fullDescription}</p>
              
              <div className="flex gap-4">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl transition-colors"
                >
                  <FaGithub />
                  Ver Código
                </a>
              </div>
            </div>
          </div>

   
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <FaCode className="text-purple-400" />
              Tecnologias Utilizadas
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span 
                  key={index}
                  className="bg-purple-600/80 text-white px-4 py-2 rounded-full font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}