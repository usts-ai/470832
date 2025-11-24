import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      title: 'WordPress & Elementor Pro',
      description: 'Utilisation des outils les plus performants du marché pour créer des sites web exceptionnels.',
      gradient: 'from-[#007BFF] to-[#40E0D0]',
    },
    {
      title: 'Crocoblock Suite',
      description: 'JetEngine, JetSmartFilters et JetFormBuilder pour des fonctionnalités avancées sur mesure.',
      gradient: 'from-[#7B1FA2] to-[#007BFF]',
    },
    {
      title: 'Performance Optimale',
      description: 'Optimisation avec WP Rocket et stratégies de cache pour des temps de chargement ultra-rapides.',
      gradient: 'from-[#40E0D0] to-[#7B1FA2]',
    },
    {
      title: 'SEO Avancé',
      description: 'Stratégie SEO complète avec Rank Math, schema.org et optimisation technique approfondie.',
      gradient: 'from-[#007BFF] to-[#7B1FA2]',
    },
  ];

  return (
    <section id="fonctionnalites" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Stack Technique
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Des technologies de pointe pour des résultats exceptionnels
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className={`bg-gradient-to-br ${feature.gradient} rounded-2xl p-8 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-white/90 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] rounded-3xl p-8 sm:p-12 text-center text-white"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl sm:text-4xl font-bold mb-4">
            Conception Responsive & Accessible
          </h3>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Tous nos sites sont conçus pour être parfaitement adaptés à tous les appareils
            et conformes aux standards d&apos;accessibilité web.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
