import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGithub } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Obrigado, ${formData.name}! Sua mensagem foi enviada. Entrarei em contato em breve!`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 py-20">
      <div className="container mx-auto px-6 max-w-6xl">
        
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
            Vamos Conversar?
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Estou disponível para novas oportunidades. Entre em contato!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Informações</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                  <FaPhone className="text-green-500" />
                  <div>
                    <p className="font-semibold">Telefone</p>
                    <p>(xx) xxxxx-xxxx</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                  <FaEnvelope className="text-red-500" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p>rafaellsantiagoms@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                  <FaMapMarkerAlt className="text-blue-500" />
                  <div>
                    <p className="font-semibold">Localização</p>
                    <p>Taboão da Serra, SP</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-gray-600 dark:text-gray-300">
                  <FaGithub className="text-gray-800 dark:text-gray-300" />
                  <div>
                    <p className="font-semibold">GitHub</p>
                    <a 
                      href="https://github.com/RafaellSantiagoMS" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      RafaellSantiagoMS
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

        
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">Nome *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 mb-2 font-semibold">Mensagem *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    className="w-full p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Escreva sua mensagem aqui..."
                    required
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}