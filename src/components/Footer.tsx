import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    services: [
      'Types de contenu personnalisés',
      'Filtres interactifs',
      'Formulaires avancés',
      'Optimisation SEO',
    ],
    technologies: [
      'WordPress',
      'Elementor Pro',
      'Crocoblock',
      'WP Rocket',
    ],
    entreprise: [
      'À propos',
      'Réalisations',
      'Blog',
      'Contact',
    ],
  };

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          <div className="lg:col-span-2">
            <motion.div
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">WP</span>
              </div>
              <span className="text-xl font-bold">Chef de Projet Web</span>
            </motion.div>
            <p className="text-gray-400 mb-4 max-w-md">
              Création de sites web professionnels avec WordPress, Elementor Pro et Crocoblock.
              Délais respectés, qualité optimale.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button
                  key={index}
                  type="button"
                  aria-label={social.name}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-[#007BFF] hover:to-[#7B1FA2] transition-all cursor-pointer"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <button
                    type="button"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Technologies</h3>
            <ul className="space-y-2">
              {footerLinks.technologies.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <button
                    type="button"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {footerLinks.entreprise.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                >
                  <button
                    type="button"
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {link}
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Chef de Projet Web. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <button type="button" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                Mentions légales
              </button>
              <button type="button" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                Politique de confidentialité
              </button>
              <button type="button" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                CGV
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
