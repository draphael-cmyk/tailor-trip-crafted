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
      question: 'Quantos dias preciso para a Rota Romântica?',
      answer: 'Recomendamos de 3 a 7 dias, dependendo do seu ritmo e interesses. Em 3 dias você cobre os destaques (Rothenburg, Neuschwanstein, Würzburg). Em 7 dias, exploramos tesouros escondidos como Dinkelsbühl, Nördlingen e a Wieskirche.',
    },
    {
      question: 'Qual a melhor época para fazer a rota?',
      answer: 'De abril a dezembro. Cada estação tem seu charme: primavera com flores, verão com dias longos, outono com cores espetaculares e inverno com mercados de Natal mágicos em Rothenburg e Nördlingen.',
    },
    {
      question: 'Carro, trem ou motorista privativo?',
      answer: 'Depende do seu perfil. A rota é ideal de carro (flexibilidade total) ou com motorista-guia em português (conforto máximo). Algumas cidades também são conectadas por trem. Nós recomendamos a melhor opção para você.',
    },
    {
      question: 'O que está incluído em uma viagem personalizada pela rota?',
      answer: 'Podemos organizar tudo ou apenas partes: roteiro dia a dia, hotéis de charme, guias em português, transporte, reservas em restaurantes e experiências exclusivas — tudo sob medida.',
    },
    {
      question: 'Em quanto tempo recebo a proposta?',
      answer: 'Em até 7 dias você recebe um roteiro base com paradas, hospedagens e experiências ajustados ao seu perfil e orçamento.',
    },
    {
      question: 'Vocês oferecem suporte durante a viagem?',
      answer: 'Sim, conforme o serviço contratado. Você pode ter um guia-motorista em português durante toda a rota, ou suporte remoto para ajustes e imprevistos.',
    },
    {
      question: 'Dá para combinar a Rota Romântica com outros destinos?',
      answer: 'Sim! A rota combina perfeitamente com Munique, os Alpes bávaros, Lago de Constança, Suíça ou Áustria. Criamos um roteiro integrado com logística bem encaixada.',
    },
    {
      question: 'É possível viajar com crianças?',
      answer: 'Sim. Ajustamos o ritmo, incluímos paradas estratégicas e experiências que funcionam para a família — como o Castelo de Harburg com seus contos de fadas, os lagos alpinos e pausas em parques.',
    },
    {
      question: '"Personalizado" é sempre mais caro?',
      answer: 'Não. Personalizado é otimização: você investe no que realmente importa e corta o que não faz sentido. Um pacote genérico pode custar mais ao incluir paradas e hotéis que não te interessam.',
    },
    {
      question: 'Como eu começo agora?',
      answer: 'Faça o diagnóstico em 60 segundos ou envie seu pedido no formulário. A gente te responde com uma proposta personalizada para a sua Rota Romântica.',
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
            Perguntas frequentes sobre a Rota Romântica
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
