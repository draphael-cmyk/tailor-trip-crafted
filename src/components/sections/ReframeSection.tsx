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
            A Rota Romântica não é{' '}
            <span className="text-gold-600">"mais uma rota turística"</span>.{' '}
            <span className="italic">É uma jornada pessoal.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8"
          >
            Com mais de 50 cidades ao longo de 400 km, a maioria dos turistas segue o 
            mesmo roteiro genérico. Nós operamos como <strong className="text-foreground">alfaiates</strong> — 
            selecionamos as paradas certas para o seu perfil, revelamos tesouros escondidos e 
            garantimos que cada dia seja memorável.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-block px-8 py-6 bg-primary/5 border border-primary/10 rounded-2xl"
          >
            <p className="text-xl md:text-2xl font-serif text-primary">
              De 3 a 7 dias, de abril a dezembro.{' '}
              <span className="block mt-2">Sua Rota Romântica, do seu jeito.</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReframeSection;
