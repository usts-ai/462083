import React from 'react';
import { motion } from 'framer-motion';
import { FaWordpress, FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Footer: React.FC = () => {
  const footerLinks = {
    services: [
      { name: 'Développement WordPress', url: '#services' },
      { name: 'Refonte de Site', url: '#services' },
      { name: 'E-commerce WooCommerce', url: '#services' },
      { name: 'Annuaires & Recherche', url: '#services' },
      { name: 'Espaces Membres', url: '#services' },
    ],
    information: [
      { name: 'À propos', url: '#' },
      { name: 'Portfolio', url: '#portfolio' },
      { name: 'Compétences', url: '#skills' },
      { name: 'Témoignages', url: '#' },
      { name: 'FAQ', url: '#' },
    ],
    legal: [
      { name: 'Mentions légales', url: '#' },
      { name: 'Politique de confidentialité', url: '#' },
      { name: 'Conditions générales', url: '#' },
      { name: 'Cookies', url: '#' },
    ],
  };

  const socialMedia = [
    { icon: <FaTwitter />, url: '#', name: 'Twitter' },
    { icon: <FaFacebookF />, url: '#', name: 'Facebook' },
    { icon: <FaLinkedinIn />, url: '#', name: 'LinkedIn' },
    { icon: <FaInstagram />, url: '#', name: 'Instagram' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center mb-4">
              <FaWordpress className="text-3xl mr-2 text-[#00C9FF]" />
              <span className="font-bold text-xl">
                Dev<span className="text-[#00C9FF]">WordPress</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6">
              Expert en développement WordPress sur-mesure, spécialisé dans la création d'annuaires, d'espaces membres et de solutions e-commerce.
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <FaEnvelope className="text-[#00C9FF] mr-3" />
                <a href="mailto:contact@devwordpress.fr" className="text-gray-400 hover:text-[#00C9FF] transition-colors">
                  contact@devwordpress.fr
                </a>
              </div>
              <div className="flex items-center">
                <FaPhone className="text-[#00C9FF] mr-3" />
                <a href="tel:+33612345678" className="text-gray-400 hover:text-[#00C9FF] transition-colors">
                  +33 6 12 34 56 78
                </a>
              </div>
              <div className="flex items-center">
                <FaMapMarkerAlt className="text-[#00C9FF] mr-3" />
                <span className="text-gray-400">Paris, France</span>
              </div>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-4 relative">
              <span className="relative z-10">Services</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#00C9FF]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.url}
                    className="text-gray-400 hover:text-[#00C9FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4 relative">
              <span className="relative z-10">Information</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#00C9FF]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.information.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.url}
                    className="text-gray-400 hover:text-[#00C9FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4 relative">
              <span className="relative z-10">Légal</span>
              <span className="absolute bottom-0 left-0 w-12 h-1 bg-[#00C9FF]"></span>
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <motion.li 
                  key={index}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  <a 
                    href={link.url}
                    className="text-gray-400 hover:text-[#00C9FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex space-x-4 mt-6">
              {socialMedia.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  className="bg-gray-800 hover:bg-[#00C9FF] w-10 h-10 rounded-full flex items-center justify-center text-white transition-colors"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div 
          className="relative p-8 mb-12 rounded-2xl overflow-hidden bg-gradient-to-r from-gray-800 to-gray-900 border border-gray-700"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Background decorations */}
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-[#00C9FF] blur-[100px] opacity-20"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full bg-[#92FE9D] blur-[100px] opacity-20"></div>
          
          <div className="grid md:grid-cols-3 gap-6 items-center relative z-10">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-2">Abonnez-vous à ma newsletter</h3>
              <p className="text-gray-400">
                Recevez mes conseils WordPress et mes offres exclusives directement dans votre boîte mail.
              </p>
            </div>
            <div>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="flex-1 px-4 py-3 rounded-l-lg focus:outline-none bg-gray-700 border-y border-l border-gray-600 text-white"
                />
                <motion.button
                  className="bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] text-white px-4 py-3 rounded-r-lg font-medium"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  S'abonner
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <motion.p 
            className="text-gray-500"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            © {currentYear} DevWordPress. Tous droits réservés. Conçu avec passion en France.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
