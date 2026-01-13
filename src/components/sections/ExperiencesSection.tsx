import React from 'react';
import { motion } from 'framer-motion';
import castleImage from '@/assets/castle-bavaria.jpg';
import christmasImage from '@/assets/christmas-market.jpg';
import vineyardImage from '@/assets/vineyard-mosel.jpg';
import memorialImage from '@/assets/memorial-berlin.jpg';
import alpsImage from '@/assets/alps-lake.jpg';
import automotiveImage from '@/assets/automotive-museum.jpg';

const ExperiencesSection: React.FC = () => {
  const experiences = [
    {
      image: castleImage,
      title: 'Castelos da Baviera e rotas cênicas',
      category: 'Cultura & História',
    },
    {
      image: christmasImage,
      title: 'Mercados de Natal (cidades e datas certas)',
      category: 'Festivo',
    },
    {
      image: vineyardImage,
      title: 'Vales do Reno e Mosel (vinhos + paisagens)',
      category: 'Gastronomia',
    },
    {
      image: memorialImage,
      title: 'Memória da Segunda Guerra (roteiro com contexto)',
      category: 'História',
    },
    {
      image: alpsImage,
      title: 'Alpes (lagos, teleféricos, spas, vilas)',
      category: 'Natureza',
    },
    {
      image: automotiveImage,
      title: 'Automotivo (Porsche/Mercedes e experiências)',
      category: 'Especializado',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Ideias para você se enxergar na viagem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Inspirações que costumam funcionar muito bem — e que nós adaptamos ao seu perfil, 
            ao seu tempo e ao seu investimento.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-gold-500/90 text-foreground text-xs font-medium rounded-full mb-3">
                  {exp.category}
                </span>
                <h3 className="font-serif text-xl text-cream-100 group-hover:text-gold-300 transition-colors">
                  {exp.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
