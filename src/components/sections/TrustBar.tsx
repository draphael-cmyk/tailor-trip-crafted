import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Compass, Map, Users, Star, Award } from 'lucide-react';

const TrustBar: React.FC = () => {
  const items = [
    { icon: MessageCircle, text: 'Atendimento em português' },
    { icon: Compass, text: 'Viagens privativas' },
    { icon: Map, text: 'Curadoria local' },
    { icon: Users, text: 'Logística inteligente' },
    { icon: Star, text: 'Depoimentos reais' },
    { icon: Award, text: 'Membro DBV & DMCS' },
  ];

  return (
    <section className="bg-primary py-6 md:py-8 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 md:gap-x-12"
        >
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center gap-2 text-primary-foreground/90"
            >
              <item.icon className="w-4 h-4 text-gold-400" />
              <span className="text-sm font-medium whitespace-nowrap">{item.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustBar;
