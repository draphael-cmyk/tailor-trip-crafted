import React from 'react';
import { motion } from 'framer-motion';
import { Map, Home, Sparkles, Route, Wallet, Headphones, Castle } from 'lucide-react';

const DeliverablesSection: React.FC = () => {
  const deliverables = [
    { icon: Map, text: 'Roteiro detalhado dia a dia pela Rota Romântica + mapas digitais' },
    { icon: Sparkles, text: 'Curadoria local de cada cidade (tesouros escondidos, melhores horários, segredos da rota)' },
    { icon: Home, text: 'Hospedagens de charme em cada parada (de boutiques medievais a castelos-hotel)' },
    { icon: Castle, text: 'Experiências que marcam (castelos, vinhos, história, mercados de Natal, arte barroca)' },
    { icon: Route, text: 'Logística precisa (carro, trem ou motorista privativo, estacionamentos, reservas)' },
    { icon: Wallet, text: 'Custo-benefício real (priorizamos valor e evitamos armadilhas turísticas)' },
    { icon: Headphones, text: 'Suporte em português antes e durante a viagem (conforme o serviço)' },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
              O que você recebe <span className="text-gold-600">(na prática)</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {deliverables.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border hover:border-primary/20 hover:shadow-soft transition-all duration-300"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-foreground/80 leading-relaxed pt-2">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliverablesSection;
