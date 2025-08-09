import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaWrench, FaShoppingCart, FaSearch, FaLock, FaRocket } from 'react-icons/fa';

const Services: React.FC = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: 'Développement WordPress',
      description: 'Création et personnalisation de thèmes et plugins WordPress selon vos besoins spécifiques.'
    },
    {
      icon: <FaWrench />,
      title: 'Refonte de Site',
      description: 'Modernisation complète de votre site WordPress avec migration sécurisée et sans perte de données.'
    },
    {
      icon: <FaShoppingCart />,
      title: 'E-commerce WooCommerce',
      description: 'Mise en place et personnalisation de boutiques en ligne avec WooCommerce et options de paiement.'
    },
    {
      icon: <FaSearch />,
      title: 'Annuaires & Recherche',
      description: 'Création d\'annuaires personnalisés avec fonctionnalités de recherche avancée et filtrage.'
    },
    {
      icon: <FaLock />,
      title: 'Espaces Membres',
      description: 'Développement d\'espaces privés et sécurisés pour les utilisateurs avec gestion des rôles.'
    },
    {
      icon: <FaRocket />,
      title: 'Optimisation Performance',
      description: 'Amélioration des temps de chargement et de l\'expérience utilisateur sur votre site WordPress.'
    }
  ];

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
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[#007BFF] font-medium">Mes Services</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Solutions WordPress professionnelles</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Des services complets pour répondre à tous vos besoins de développement WordPress,
            du site vitrine à l'annuaire complexe avec espace membre.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all group"
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.2 } 
              }}
            >
              <div className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white p-3 rounded-lg inline-block mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#007BFF] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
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
          <motion.a 
            href="#contact"
            className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-8 py-3 rounded-full font-medium inline-flex items-center gap-2 hover:shadow-lg transition-all transform hover:-translate-y-1"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discuter de votre projet
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
