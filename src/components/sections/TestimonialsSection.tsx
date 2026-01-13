import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      text: 'A viagem foi impecável do início ao fim. Cada detalhe pensado com carinho e profissionalismo. Voltamos encantados com a Alemanha!',
      author: 'Maria e João',
      location: 'São Paulo, Brasil',
      route: 'Rota Romântica + Munique',
    },
    {
      text: 'Nunca imaginei que viajar com crianças poderia ser tão tranquilo. O roteiro respeitou nosso ritmo e os pequenos adoraram cada parada.',
      author: 'Família Oliveira',
      location: 'Porto Alegre, Brasil',
      route: 'Baviera em família',
    },
    {
      text: 'O suporte durante toda a viagem fez toda a diferença. Quando tivemos um imprevisto, a equipe resolveu tudo rapidamente. Nota 10!',
      author: 'Roberto Silva',
      location: 'Lisboa, Portugal',
      route: 'Alemanha + Áustria',
    },
    {
      text: 'A curadoria de experiências foi excepcional. Descobrimos lugares que nunca encontraríamos sozinhos. Valeu cada centavo investido.',
      author: 'Ana Carolina',
      location: 'Rio de Janeiro, Brasil',
      route: 'Mercados de Natal',
    },
    {
      text: 'Como entusiasta de carros, o roteiro automotivo foi um sonho realizado. Porsche, Mercedes, Nürburgring... tudo organizado perfeitamente.',
      author: 'Pedro Mendes',
      location: 'Belo Horizonte, Brasil',
      route: 'Rota Automotiva',
    },
    {
      text: 'A atenção aos detalhes é impressionante. Desde os hotéis escolhidos até os restaurantes indicados, tudo com muito carinho e qualidade.',
      author: 'Carla e Felipe',
      location: 'Curitiba, Brasil',
      route: 'Suíça + Alemanha',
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
            Quem viaja com a gente viaja mais leve
          </h2>
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
            ))}
          </div>
        </motion.div>

        {/* Testimonials Grid */}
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
