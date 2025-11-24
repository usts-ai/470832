import React from 'react';
import { motion } from 'framer-motion';

const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Analyse & Cadrage',
      description: 'Clarification des besoins avec le client et élaboration du cahier des charges détaillé.',
      icon: '📋',
    },
    {
      number: '02',
      title: 'Développement',
      description: 'Architecture fonctionnelle et technique via JetEngine, configuration UI avec Elementor Pro.',
      icon: '⚙️',
    },
    {
      number: '03',
      title: 'Optimisation',
      description: 'Mise en place de la stratégie SEO, optimisation des performances et intégration des fonctionnalités.',
      icon: '🚀',
    },
    {
      number: '04',
      title: 'Mise en Production',
      description: 'Tests finaux, déploiement supervisé avec plan de rollback pour garantir la continuité de service.',
      icon: '✅',
    },
  ];

  return (
    <section id="processus" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
            Notre Processus
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Un workflow structuré pour garantir qualité et délais
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#40E0D0] transform -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative z-10">
                  <div className="text-6xl mb-4">{step.icon}</div>
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="inline-flex items-center space-x-4 bg-white rounded-full px-8 py-4 shadow-lg">
            <div className="w-3 h-3 bg-[#40E0D0] rounded-full animate-pulse" />
            <span className="text-gray-800 font-semibold">
              Suivi en temps réel via ClickUp
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
