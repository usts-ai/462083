import React from 'react';
import { motion } from 'framer-motion';
import { FaWordpress, FaHtml5, FaCss3Alt, FaPhp, FaJs, FaDatabase } from 'react-icons/fa';

const Skills: React.FC = () => {
  const skills = [
    { name: 'WordPress', icon: <FaWordpress />, percentage: 95, color: '#21759B' },
    { name: 'HTML5/CSS3', icon: <FaHtml5 />, percentage: 90, color: '#E44D26' },
    { name: 'PHP', icon: <FaPhp />, percentage: 85, color: '#777BB3' },
    { name: 'JavaScript', icon: <FaJs />, percentage: 80, color: '#F7DF1E' },
    { name: 'MySQL', icon: <FaDatabase />, percentage: 75, color: '#4479A1' },
    { name: 'DIVI', icon: <FaWordpress />, percentage: 95, color: '#FF9900' }
  ];

  const technologies = [
    { name: 'WordPress', icon: <FaWordpress />, color: '#21759B' },
    { name: 'WooCommerce', icon: <FaWordpress />, color: '#96588A' },
    { name: 'DIVI', icon: <FaWordpress />, color: '#FF9900' },
    { name: 'HTML5', icon: <FaHtml5 />, color: '#E44D26' },
    { name: 'CSS3', icon: <FaCss3Alt />, color: '#264DE4' },
    { name: 'PHP', icon: <FaPhp />, color: '#777BB3' },
    { name: 'JavaScript', icon: <FaJs />, color: '#F7DF1E' },
    { name: 'MySQL', icon: <FaDatabase />, color: '#4479A1' },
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
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-[#007BFF] font-medium">Compétences</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Expertise technique</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez mon ensemble de compétences techniques pour créer des solutions WordPress 
            performantes, sécurisées et sur-mesure.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Skill bars */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {skills.map((skill, index) => (
              <motion.div key={index} className="mb-8" variants={itemVariants}>
                <div className="flex justify-between mb-2">
                  <div className="flex items-center">
                    <span className="text-xl mr-2" style={{ color: skill.color }}>
                      {skill.icon}
                    </span>
                    <h3 className="font-semibold">{skill.name}</h3>
                  </div>
                  <span className="font-semibold">{skill.percentage}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full rounded-full" 
                    style={{ backgroundColor: skill.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Tech cloud */}
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {technologies.map((tech, index) => (
              <motion.div 
                key={index}
                className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center justify-center text-center"
                variants={itemVariants}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                  transition: { duration: 0.2 } 
                }}
              >
                <div 
                  className="text-3xl mb-2"
                  style={{ color: tech.color }}
                >
                  {tech.icon}
                </div>
                <span className="font-medium">{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div 
          className="mt-16 text-center bg-white rounded-xl p-8 shadow-lg border border-gray-100"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-4">Besoin d'une expertise WordPress ?</h3>
          <p className="text-gray-600 mb-6 max-w-3xl mx-auto">
            Je suis spécialisé dans le développement WordPress depuis plus de 7 ans, 
            avec une expertise particulière en création d'annuaires, d'espaces membres
            et de solutions e-commerce personnalisées.
          </p>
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

export default Skills;
