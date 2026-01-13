import React from 'react';
import { motion } from 'framer-motion';

const ReframeSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-cream-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6"
          >
            Personalizado não é{' '}
            <span className="text-gold-600">"luxo"</span>.{' '}
            <span className="italic">É estratégia.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
          >
            Ao contrário das agências tradicionais que tentam encaixar você em um 
            "pacote de prateleira" (com hotéis que você não escolheu e passeios que 
            não te interessam), nós operamos como <strong className="text-foreground">alfaiates</strong>.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-8 py-6 bg-primary/5 border border-primary/10 rounded-2xl"
          >
            <p className="text-xl md:text-2xl font-serif text-primary">
              Desenhamos a viagem a partir de você.{' '}
              <span className="block mt-2">Do seu ritmo. E, crucialmente, do seu orçamento.</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReframeSection;
