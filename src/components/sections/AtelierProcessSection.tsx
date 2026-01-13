import React from 'react';
import { motion } from 'framer-motion';
import { Video, FileText, Settings, Headphones } from 'lucide-react';

const AtelierProcessSection: React.FC = () => {
  const steps = [
    {
      icon: Video,
      number: '1',
      title: 'O Diagnóstico (Consultoria)',
      description: 'Não enviamos preços por e-mail sem te ouvir. Agendamos uma conversa (vídeo) para entender quem você é: gostos, aversões, sonhos e necessidades logísticas.',
      detail: 'Consultoria Inicial (1 hora): videochamada + questionário de perfil',
    },
    {
      icon: FileText,
      number: '2',
      title: 'O Desenho (O Roteiro)',
      description: 'Nossa equipe cria uma primeira versão da sua jornada. Não é um PDF genérico. É um plano dia a dia, pensado para a época do ano da sua viagem.',
      detail: 'Proposta de Viagem: em até 7 dias, você recebe um roteiro base com detalhes ajustados às suas ideias e desejos',
    },
    {
      icon: Settings,
      number: '3',
      title: 'O Ajuste (Refinamento)',
      description: 'Refinamos juntos cada detalhe até que o roteiro esteja perfeito para você.',
      detail: 'Ajustes e Refinamento: conversa adicional de até 30 minutos para ajustes',
    },
    {
      icon: Headphones,
      number: '4',
      title: 'A Execução (O Suporte)',
      description: 'Durante a viagem, você não está sozinho. Seja com guias-motoristas ou com suporte remoto, você tem uma "torre de controle" cuidando dos seus passos.',
      detail: 'Execução: fechamos a proposta e organizamos a viagem para você aproveitar com tranquilidade',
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
            Como funciona o nosso{' '}
            <span className="text-gold-600">Atelier de Viagens</span>
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-gold-500 to-primary/30 hidden md:block" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="flex gap-4 md:gap-8">
                  {/* Icon Circle */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                      <step.icon className="w-6 h-6 md:w-7 md:h-7 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gold-500 rounded-full flex items-center justify-center text-xs font-bold text-foreground">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-card rounded-2xl p-6 md:p-8 border border-border shadow-soft">
                    <h3 className="font-serif text-xl md:text-2xl text-foreground mb-3">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="px-4 py-3 bg-muted/50 rounded-lg border-l-4 border-gold-500">
                      <p className="text-sm text-foreground/80">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AtelierProcessSection;
