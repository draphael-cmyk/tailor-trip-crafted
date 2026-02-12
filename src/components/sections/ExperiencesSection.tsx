import React from 'react';
import { motion } from 'framer-motion';
import rothenburqImage from '@/assets/rota-rothenburg-car.jpg';
import wurzburgImage from '@/assets/rota-wurzburg.jpg';
import dinkelsbuhlImage from '@/assets/rota-dinkelsbuhl.jpg';
import nordlingenImage from '@/assets/rota-nordlingen.jpg';
import augsburgImage from '@/assets/rota-augsburg.jpg';
import schwangauImage from '@/assets/rota-schwangau.jpg';
import landsbergImage from '@/assets/rota-landsberg.jpg';
import wallsImage from '@/assets/rota-walls.jpg';

const ExperiencesSection: React.FC = () => {
  const experiences = [
    {
      image: rothenburqImage,
      title: 'Rothenburg ob der Tauber',
      subtitle: 'A joia medieval da rota com muralhas intactas e o icônico Plönlein',
      category: 'Cidade Medieval',
    },
    {
      image: wurzburgImage,
      title: 'Würzburg',
      subtitle: 'Residência barroca UNESCO, vinhedos e a Ponte Velha sobre o Main',
      category: 'Barroco & Vinhos',
    },
    {
      image: dinkelsbuhlImage,
      title: 'Dinkelsbühl',
      subtitle: 'A cidade salva pelas crianças — casas enxaimel e muralhas medievais',
      category: 'História Viva',
    },
    {
      image: nordlingenImage,
      title: 'Nördlingen',
      subtitle: 'Construída na cratera de um meteoro, com muralha completamente preservada',
      category: 'Geologia & História',
    },
    {
      image: augsburgImage,
      title: 'Augsburg',
      subtitle: 'A cidade romana de 2.000 anos com a Fuggerei e arquitetura renascentista',
      category: 'Patrimônio Romano',
    },
    {
      image: schwangauImage,
      title: 'Schwangau & Füssen',
      subtitle: 'Neuschwanstein, Hohenschwangau, lagos alpinos e o final de conto de fadas',
      category: 'Castelos & Alpes',
    },
    {
      image: landsbergImage,
      title: 'Landsberg am Lech',
      subtitle: 'Centro histórico às margens do rio Lech com torre panorâmica Schmalzturm',
      category: 'Vila Encantadora',
    },
    {
      image: wallsImage,
      title: 'Muralhas & Tesouros Escondidos',
      subtitle: 'Wieskirche UNESCO, Castelo de Harburg, Bad Mergentheim e joias secretas',
      category: 'Fora do Roteiro',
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
            As paradas da Rota Romântica
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            De Würzburg a Füssen, cada cidade tem sua personalidade. 
            Nós selecionamos as melhores para o seu perfil.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-block px-3 py-1 bg-gold-500/90 text-foreground text-xs font-medium rounded-full mb-3">
                  {exp.category}
                </span>
                <h3 className="font-serif text-lg text-cream-100 group-hover:text-gold-300 transition-colors mb-1">
                  {exp.title}
                </h3>
                <p className="text-xs text-cream-200/70 leading-relaxed">
                  {exp.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperiencesSection;
