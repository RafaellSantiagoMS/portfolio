import { FaGraduationCap, FaCertificate, FaCode, FaHeart } from 'react-icons/fa';

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
            Sobre Mim
          </h1>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg mb-12">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
            Resumo Profissional
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
            <p>
              Sou uma pessoa muito interessada por tecnologia desde criança, e hoje vejo que é possível 
              trabalhar com isso criando soluções que ajudem a vida das pessoas.
            </p>
            <p>
              Atualmente sou estudante de <span className="font-semibold text-blue-600 dark:text-blue-400">Desenvolvedor Front End</span> 
              e possuo habilidades em HTML, CSS, JavaScript e React. Estou comprometido a aprimorar meus 
              conhecimentos na área e adquirir experiência prática no desenvolvimento de soluções web.
            </p>
            <p>
              Cursando <span className="font-semibold">Engenharia de Software na FIAP</span> e busco minha 
              primeira oportunidade para aplicar meu conhecimento em projetos reais e desafiadores.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
              <FaGraduationCap className="text-blue-500" />
              Formação Acadêmica
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Engenharia de Software</h3>
                <p className="text-gray-600 dark:text-gray-300">FIAP</p>
                <p className="text-gray-500 dark:text-gray-400">Março 2025 - Cursando</p>
              </div>
            </div>
          </div>

       
          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
              <FaCertificate className="text-green-500" />
              Cursos e Certificações
            </h2>
            <div className="space-y-4">
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Desenvolvedor Web Front End</h3>
                <p className="text-gray-600 dark:text-gray-300">DevQuest - DevemDobro</p>
                <p className="text-gray-500 dark:text-gray-400">Agosto 2024 - Cursando</p>
              </div>
            </div>
          </div>

        </div>

    
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg mt-8">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
            <FaCode className="text-purple-500" />
            Tecnologias & Habilidades
          </h2>
          <div className="flex flex-wrap gap-3">
            {['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git', 'GitHub', 'Responsive Design'].map((skill) => (
              <span 
                key={skill}
                className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full font-medium transition-all hover:scale-105"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}