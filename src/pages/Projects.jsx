import { useState } from 'react';
import { projectsData } from '../data/projects';
import ProjectCard from '../components/layout/ProjectCard';
import SearchBar from '../components/layout/SearchBar';

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  
  const filteredProjects = projectsData.filter(project => {
    const matchesSearch = 
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.technologies.some(tech => 
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    
    const matchesCategory = 
      selectedCategory === 'Todos' || project.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });


  const categories = ['Todos', ...new Set(projectsData.map(project => project.category))];

  return (
    <div className="page-container">
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        

        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Meus Projetos
          </h1>
        </div>

        <div className="max-w-4xl mx-auto mb-12 space-y-6">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.length > 0 ? (
            filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
              <div className="content-card">
                <div className="text-8xl mb-6">🔍</div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Nenhum projeto localizado
                </h3>
                <p className="text-gray-300 text-xl mb-8">
                  {searchTerm 
                    ? `Não encontramos projetos para "${searchTerm}"`
                    : 'Tente ajustar os filtros de busca'
                  }
                </p>
                <button 
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('Todos');
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                >
                  Limpar Busca
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}