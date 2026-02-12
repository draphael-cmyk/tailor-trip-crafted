import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      text: 'A Rota Romântica foi a viagem da nossa vida. Cada cidadezinha mais encantadora que a outra, e o roteiro respeitou perfeitamente nosso ritmo. Rothenburg de noite, praticamente sozinhos, foi mágico!',
      author: 'Maria e João',
      location: 'São Paulo, Brasil',
      route: 'Rota Romântica completa',
    },
    {
      text: 'Viajamos com duas crianças pequenas e tudo fluiu perfeitamente. O Castelo de Harburg com seus contos de fadas e Neuschwanstein foram inesquecíveis. A logística impecável fez toda a diferença.',
      author: 'Família Oliveira',
      location: 'Porto Alegre, Brasil',
      route: 'Rota Romântica em família',
    },
    {
      text: 'Os guias em português tornaram cada parada uma aula de história viva. Em Dinkelsbühl, aprendemos sobre a lenda da criança que salvou a cidade. Nunca teríamos descoberto isso sozinhos.',
      author: 'Roberto Silva',
      location: 'Lisboa, Portugal',
      route: 'Rota com guias privativos',
    },
    {
      text: 'Fizemos a rota no período dos mercados de Natal. Rothenburg coberta de neve, com Glühwein e Lebkuchen... parecia um conto de fadas. A curadoria de hotéis de charme foi excepcional.',
      author: 'Ana Carolina',
      location: 'Rio de Janeiro, Brasil',
      route: 'Rota Romântica no Natal',
    },
    {
      text: 'Como amante de vinhos, a parada em Würzburg com degustação nos vinhedos da Francônia foi o ponto alto. E a Residência barroca é de tirar o fôlego. Valeu cada centavo!',
      author: 'Pedro Mendes',
      location: 'Belo Horizonte, Brasil',
      route: 'Rota com foco em vinhos',
    },
    {
      text: 'Nördlingen dentro da cratera de um meteoro, Augsburg com 2.000 anos de história... lugares que nunca teríamos incluído por conta própria. A equipe conhece joias que nenhum guia turístico menciona.',
      author: 'Carla e Felipe',
      location: 'Curitiba, Brasil',
      route: 'Rota Romântica + tesouros',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream-gradient overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Quem viaja a Rota Romântica com a gente
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-background rounded-2xl p-6 border border-border shadow-soft hover:shadow-card transition-shadow"
            >
              <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
              <p className="text-foreground/80 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-sm">
                    {testimonial.author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-xs text-gold-600 font-medium">{testimonial.route}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
