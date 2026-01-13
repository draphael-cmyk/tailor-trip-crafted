import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: 'O que está incluído em uma viagem privativa personalizada?',
      answer: 'Podemos organizar 100% da sua viagem ou apenas partes. O escopo pode incluir roteiro, curadoria de hospedagens, logística, guias, transfers e experiências — tudo sob medida.',
    },
    {
      question: 'Preciso contratar tudo?',
      answer: 'Não. Você escolhe: viagem completa, roteiro, guias em português, transporte ou combinações.',
    },
    {
      question: 'Como começam os primeiros passos?',
      answer: 'Com o diagnóstico (questionário + conversa). A partir disso, desenhamos a primeira proposta coerente com seu perfil e orçamento.',
    },
    {
      question: 'Em quanto tempo recebo a proposta?',
      answer: 'Em até 7 dias você recebe um roteiro base com detalhes ajustados.',
    },
    {
      question: 'Vocês oferecem suporte durante a viagem?',
      answer: 'Sim, conforme o serviço contratado, você tem suporte em português para ajustes e imprevistos.',
    },
    {
      question: 'Posso combinar Alemanha, Suíça e Áustria (e até norte da Itália)?',
      answer: 'Sim. Criamos um roteiro integrado, com deslocamentos realistas e logística bem encaixada.',
    },
    {
      question: 'Dá para viajar com crianças com conforto?',
      answer: 'Sim. Ajustamos ritmo, pausas e experiências que funcionam para a família (de verdade).',
    },
    {
      question: 'Vocês ajudam com carro/aluguel e orientação para dirigir?',
      answer: 'Sim. Sugerimos o melhor modelo (trem/carro/transfer) e orientamos rotas, regras e estacionamentos.',
    },
    {
      question: '"Personalizado" é sempre mais caro?',
      answer: 'Não. Personalizado é otimização: você corta desperdícios e investe no que realmente importa para você.',
    },
    {
      question: 'Como eu começo agora?',
      answer: 'Faça o diagnóstico em 60s ou envie seu pedido no formulário. A gente te responde com os próximos passos.',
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
            Perguntas frequentes
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-card rounded-xl border border-border px-6 data-[state=open]:shadow-soft transition-shadow"
              >
                <AccordionTrigger className="text-left font-serif text-lg hover:no-underline py-5 [&[data-state=open]>svg]:rotate-180">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
