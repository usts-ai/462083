import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const categories = ['Tous', 'Annuaires', 'E-commerce', 'Sites Vitrines', 'Espaces Membres'];

  const projects = [
    {
      id: 1,
      title: 'Annuaire Professionnel',
      category: 'Annuaires',
      image: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      description: 'Création d\'un annuaire dynamique avec recherche avancée et back-office personnalisé.'
    },
    {
      id: 2,
      title: 'Boutique Artisanale',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      description: 'Site e-commerce WooCommerce avec paiements sécurisés et gestion des stocks.'
    },
    {
      id: 3,
      title: 'Cabinet d\'Avocats',
      category: 'Sites Vitrines',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      description: 'Site vitrine élégant avec prise de rendez-vous en ligne pour un cabinet juridique.'
    },
    {
      id: 4,
      title: 'Espace Formation',
      category: 'Espaces Membres',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      description: 'Plateforme de formation en ligne avec gestion des cours et des utilisateurs.'
    },
    {
      id: 5,
      title: 'Répertoire Immobilier',
      category: 'Annuaires',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1473&q=80',
      description: 'Annuaire immobilier avec recherche avancée par filtres et carte interactive.'
    },
    {
      id: 6,
      title: 'Marketplace Locale',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
      description: 'Marketplace multi-vendeurs basée sur WordPress et WooCommerce.'
    }
  ];

  const filteredProjects = activeCategory === 'Tous' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[#007BFF] font-medium">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Mes réalisations récentes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez une sélection de projets WordPress personnalisés réalisés pour mes clients.
            Chaque projet est conçu pour répondre aux besoins spécifiques du client.
          </p>
        </motion.div>

        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-[#007BFF] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredProjects.map((project) => (
            <motion.div 
              key={project.id}
              className="group"
              variants={itemVariants}
            >
              <div className="relative overflow-hidden rounded-xl shadow-lg">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <span className="text-[#00C9FF] text-sm font-medium">{project.category}</span>
                  <h3 className="text-white text-xl font-bold mt-2">{project.title}</h3>
                  <p className="text-gray-200 text-sm mt-2">{project.description}</p>
                  <button className="mt-4 bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm py-2 px-4 rounded-full text-sm inline-block w-max transition-colors">
                    Voir le projet
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <motion.button 
            className="border-2 border-[#007BFF] text-[#007BFF] px-8 py-3 rounded-full font-medium hover:bg-[#007BFF] hover:text-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les projets
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
