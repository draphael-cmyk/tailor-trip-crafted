import React from 'react';
import { motion } from 'framer-motion';
import { Check, MapPin, Clock, Globe, Users, Shield } from 'lucide-react';
import heroImage from '@/assets/hero-travel.jpg';

const HeroSection: React.FC = () => {
  const scrollToForm = () => {
    const formSection = document.getElementById('contact-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToQuiz = () => {
    const quizSection = document.getElementById('diagnostic-quiz');
    if (quizSection) {
      quizSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Casal viajando por vila histórica na Alemanha"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-12 md:py-20">
        <div className="max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-cream-100 leading-tight mb-6"
          >
            Você não é um turista padrão.{' '}
            <span className="text-gold-400">Por que sua viagem deveria ser?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg md:text-xl text-cream-200/90 mb-8 leading-relaxed"
          >
            Muitas pessoas acreditam que uma viagem personalizada é um serviço de luxo 
            inalcançável. Na Viagem Alemanha, acreditamos no oposto:{' '}
            <strong className="text-cream-100">
              personalizar é a forma mais inteligente de investir seus recursos
            </strong>{' '}
            — com curadoria local, logística precisa e atendimento em português.
          </motion.p>

          {/* Bullet Points */}
          <motion.ul
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3 mb-10"
          >
            {[
              { icon: MapPin, text: 'Roteiro privativo desenhado a partir de você (ritmo, interesses e época do ano)' },
              { icon: Clock, text: '"Engenharia do investimento": seu budget vira decisões objetivas (sem "gorduras" de pacote)' },
              { icon: Globe, text: 'Logística invisível: conexões perfeitas entre hotéis, trens, experiências e reservas' },
              { icon: Users, text: 'Suporte em português antes e durante a viagem (conforme o serviço contratado)' },
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-gold-500/20 rounded-full flex items-center justify-center mt-0.5">
                  <item.icon className="w-3.5 h-3.5 text-gold-400" />
                </div>
                <span className="text-cream-200/80 text-sm md:text-base">{item.text}</span>
              </li>
            ))}
          </motion.ul>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 mb-6"
          >
            <button
              onClick={scrollToForm}
              className="px-8 py-4 bg-gold-500 text-foreground font-semibold rounded-lg hover:bg-gold-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Quero minha proposta sob medida
            </button>
            <button
              onClick={scrollToQuiz}
              className="px-8 py-4 border-2 border-cream-200/30 text-cream-100 font-semibold rounded-lg hover:bg-cream-100/10 hover:border-cream-200/50 transition-all duration-300"
            >
              Fazer o diagnóstico em 60s
            </button>
          </motion.div>

          {/* Trust Microcopy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-2 text-sm text-cream-300/60"
          >
            <Shield className="w-4 h-4" />
            Sem compromisso. Seus dados ficam com a gente e servem apenas para montar sua proposta e te responder.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
