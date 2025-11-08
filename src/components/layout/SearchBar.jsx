import { FaSearch } from 'react-icons/fa';

export default function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <FaSearch className="text-gray-400 text-lg" />
      </div>
      <input
        type="text"
        placeholder="Buscar projetos por nome, descrição ou tecnologia..."
        className="w-full pl-12 pr-6 py-4 bg-gray-800 border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-lg"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}