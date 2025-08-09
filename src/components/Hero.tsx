import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaWordpress, FaCode, FaCheckCircle } from 'react-icons/fa';

const Hero: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroBackground = document.querySelector('.hero-background');
      if (heroBackground) {
        (heroBackground as HTMLElement).style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12 md:pb-24">
      {/* Background elements */}
      <div className="hero-background absolute inset-0 z-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#00C9FF] blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#92FE9D] blur-3xl"></div>
        <div className="absolute top-3/4 left-2/3 w-80 h-80 rounded-full bg-[#7B1FA2] blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Hero text content */}
          <motion.div 
            className="lg:w-1/2 lg:pr-12 mb-12 lg:mb-0"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.span 
              className="inline-block bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-4 py-1 rounded-full text-sm mb-4"
              variants={itemVariants}
            >
              Expert WordPress
            </motion.span>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              variants={itemVariants}
            >
              <span className="block">Développeur WordPress</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#40E0D0]">
                professionnel
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-gray-600 text-lg md:text-xl mb-8 max-w-lg"
              variants={itemVariants}
            >
              Spécialiste en développement sur-mesure, refonte de site, et création de fonctionnalités avancées pour WordPress.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4 mb-10"
              variants={itemVariants}
            >
              <motion.a 
                href="#contact"
                className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all flex items-center gap-2 transform hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Démarrer votre projet <FaArrowRight />
              </motion.a>
              
              <motion.a 
                href="#portfolio"
                className="border-2 border-[#007BFF] text-[#007BFF] px-8 py-3 rounded-full font-medium hover:bg-[#007BFF] hover:text-white transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Voir mes réalisations
              </motion.a>
            </motion.div>
            
            <motion.div 
              className="flex items-center flex-wrap gap-4 md:gap-6"
              variants={itemVariants}
            >
              {['WordPress', 'DIVI', 'WooCommerce'].map((tech, index) => (
                <motion.div 
                  key={index}
                  className="flex items-center text-sm text-gray-600"
                  whileHover={{ scale: 1.05 }}
                >
                  <FaCheckCircle className="text-[#007BFF] mr-2" />
                  {tech}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          {/* Hero image/animation */}
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              {/* Main image */}
              <motion.div 
                className="bg-white rounded-2xl shadow-2xl overflow-hidden"
                whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 123, 255, 0.25)" }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1546146830-2cca9512c68e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2400&q=80" 
                  alt="Développement WordPress" 
                  className="w-full h-auto rounded-lg object-cover"
                />
              </motion.div>
              
              {/* Floating elements */}
              <motion.div 
                className="absolute -top-10 -left-10 bg-white p-4 rounded-lg shadow-lg flex items-center gap-3"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <FaWordpress className="text-[#21759B] text-2xl" />
                <span className="font-semibold">WordPress Expert</span>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-8 -right-8 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] p-4 rounded-lg shadow-lg text-white flex items-center gap-3"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 1 }}
              >
                <FaCode className="text-2xl" />
                <span className="font-semibold">PHP & JavaScript</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
