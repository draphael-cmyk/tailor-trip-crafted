import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Target, Compass } from 'lucide-react';

const ItineraryCardsSection: React.FC = () => {
  const cards = [
    {
      icon: Clock,
      title: 'Você define o Ritmo',
      description: 'Odeia acordar cedo? O roteiro começa às 10h. Ama fotografia? O motorista para em cada mirante. Viaja com crianças? Incluímos parques e pausas estratégicas que salvam o dia.',
    },
    {
      icon: Target,
      title: 'Você define o Foco',
      description: 'Se você ama a Segunda Guerra Mundial e odeia museus de arte, por que pagar por ambos? Nós filtramos o essencial para o seu gosto intelectual.',
    },
    {
      icon: Compass,
      title: 'Logística Invisível',
      description: 'Não vendemos apenas hotéis e trens. Vendemos a conexão perfeita entre eles. Você não fica perdido em estação sem saber plataforma, tempo de troca ou "como faz agora".',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4"
          >
            O fim do "pacote turístico"
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            A palavra "pacote" implica algo fechado, rígido. 
            Nós criamos <strong className="text-foreground">Itinerários Vivos</strong>.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/20 shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/15 transition-colors">
                <card.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-foreground mb-4">
                {card.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>
              
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-gold-500 to-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ItineraryCardsSection;
