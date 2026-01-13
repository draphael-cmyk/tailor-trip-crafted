import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Image Placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-gold-500/20 rounded-2xl flex items-center justify-center">
                <Users className="w-24 h-24 text-primary/40" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-500/20 rounded-full blur-2xl" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
                Sobre a <span className="text-gold-600">Viagem Alemanha</span>
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Somos a <strong className="text-foreground">Viagem Alemanha</strong> — uma empresa 
                  familiar especializada em viagens <strong className="text-foreground">privativas e sob 
                  medida</strong> na Alemanha, Suíça e Áustria, com atendimento em português.
                </p>
                <p>
                  Aqui, você não compra "um roteiro". Você compra <strong className="text-foreground">
                  tranquilidade</strong>, <strong className="text-foreground">curadoria local</strong> e 
                  uma viagem desenhada para funcionar no mundo real — com ritmo humano, boas escolhas 
                  e logística impecável.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
