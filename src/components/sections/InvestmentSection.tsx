import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, Zap, Shield, ChevronRight } from 'lucide-react';

const InvestmentSection: React.FC = () => {
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);

  const budgetOptions = [
    { id: 'optimize', label: 'Prefiro otimizar custo total' },
    { id: 'balanced', label: 'Conforto equilibrado' },
    { id: 'premium', label: 'Conforto alto com experiências especiais' },
    { id: 'undecided', label: 'Quero uma proposta e decido depois (sem informar valores)' },
  ];

  const steps = [
    { number: '1', text: 'Você nos diz sua estimativa de investimento (seu budget confortável).' },
    { number: '2', text: 'Nós desenhamos a melhor versão da Alemanha, Suíça ou Áustria que cabe dentro desse valor.' },
    { number: '3', text: 'Nós dizemos onde vale gastar (ex.: uma noite em um castelo que faz sentido) e onde vale simplificar (ex.: hotel funcional perto da estação para uma noite rápida).' },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 text-gold-700 rounded-full text-sm font-medium mb-4"
            >
              <DollarSign className="w-4 h-4" />
              Orçamento inteligente
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-6"
            >
              A engenharia do investimento
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Esta é a maior dúvida: "Uma viagem personalizada custa uma fortuna?"
            </motion.p>
          </div>

          {/* Answer Highlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mb-12"
          >
            <p className="text-2xl md:text-3xl font-serif text-primary">
              Ela custa <span className="text-gold-600 font-semibold">exatamente o que você planeja investir.</span>
            </p>
          </motion.div>

          {/* Explanation */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto"
          >
            Em um pacote padrão, você paga por "gorduras" que não consome. 
            No nosso modelo, fazemos <strong className="text-foreground">engenharia reversa</strong>:
          </motion.p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="relative bg-background rounded-xl p-6 border border-border"
              >
                <div className="absolute -top-4 left-6 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  {step.number}
                </div>
                <p className="pt-2 text-foreground/80 leading-relaxed">
                  {step.text}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Closing Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-lg text-muted-foreground">
              Não cobramos por "luxo" desnecessário. Cobramos pela{' '}
              <strong className="text-foreground">inteligência de fazer seu dinheiro render experiências melhores.</strong>
            </p>
          </motion.div>

          {/* Budget Selector */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.9 }}
            className="bg-background rounded-2xl p-6 md:p-8 border border-border shadow-soft"
          >
            <h3 className="font-serif text-xl text-foreground mb-6 text-center">
              Selecione seu budget confortável:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {budgetOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSelectedBudget(option.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center justify-between gap-3 ${
                    selectedBudget === option.id
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-primary/30 text-foreground/80'
                  }`}
                >
                  <span className="text-sm font-medium">{option.label}</span>
                  {selectedBudget === option.id && (
                    <ChevronRight className="w-5 h-5 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InvestmentSection;
