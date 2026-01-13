import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, Shield, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  nome: z.string().min(2, 'Nome é obrigatório').max(100),
  sobrenome: z.string().max(100).optional(),
  email: z.string().email('E-mail inválido').max(255),
  telefone: z.string().min(10, 'Telefone é obrigatório').max(20),
  destino: z.string().min(1, 'Selecione um destino'),
  tipoAjuda: z.string().min(1, 'Selecione o tipo de ajuda'),
  periodoViagem: z.string().optional(),
  duracao: z.string().optional(),
  ritmo: z.string().optional(),
  interesses: z.array(z.string()).optional(),
  budget: z.string().optional(),
  mensagem: z.string().min(10, 'Conte um pouco sobre sua viagem').max(2000),
});

type FormData = z.infer<typeof formSchema>;

const ContactFormSection: React.FC = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interesses: [],
    },
  });

  const interesses = watch('interesses') || [];

  const toggleInteresse = (interesse: string) => {
    const current = interesses;
    if (current.includes(interesse)) {
      setValue('interesses', current.filter((i) => i !== interesse));
    } else {
      setValue('interesses', [...current, interesse]);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Form submitted:', data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    toast({
      title: 'Formulário enviado!',
      description: 'Entraremos em contato em breve com sua proposta.',
    });
  };

  const destinoOptions = [
    'Alemanha',
    'Suíça',
    'Áustria',
    'Norte da Itália',
    'Outros',
    'Combinação',
  ];

  const tipoAjudaOptions = [
    'Viagem completa',
    'Guias locais em português',
    'Apenas transporte',
    'Roteiro personalizado',
  ];

  const ritmoOptions = ['Leve', 'Moderado', 'Intenso'];

  const interesseOptions = [
    'Castelos e vilas históricas',
    'Alpes e natureza',
    'História (incl. Segunda Guerra)',
    'Mercados de Natal',
    'Gastronomia e vinhos',
    'Automotivo',
    'Cultura urbana',
  ];

  const budgetOptions = [
    'Prefiro otimizar custo total',
    'Conforto equilibrado',
    'Conforto alto com experiências especiais',
    'Quero uma proposta e decido depois',
  ];

  if (isSubmitted) {
    return (
      <section id="contact-form" className="py-16 md:py-24 bg-cream-gradient">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl mx-auto text-center"
          >
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
              Obrigado pelo contato!
            </h2>
            <p className="text-lg text-muted-foreground">
              Recebemos suas informações e entraremos em contato em breve 
              para agendar sua consultoria e começar a desenhar sua viagem sob medida.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact-form" className="py-16 md:py-24 bg-cream-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Receba sua proposta sob medida
          </h2>
          <p className="text-lg text-muted-foreground">
            Leva menos de 1 minuto. Quanto mais detalhes você compartilhar, mais precisa fica a sua proposta.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="bg-background rounded-2xl p-6 md:p-8 shadow-card border border-border">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nome*
                </label>
                <input
                  {...register('nome')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="Seu nome"
                />
                {errors.nome && <p className="text-sm text-destructive mt-1">{errors.nome.message}</p>}
              </div>

              {/* Sobrenome */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Sobrenome
                </label>
                <input
                  {...register('sobrenome')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="Seu sobrenome"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  E-mail*
                </label>
                <input
                  {...register('email')}
                  type="email"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="seu@email.com"
                />
                {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
              </div>

              {/* Telefone */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Telefone/WhatsApp com DDD*
                </label>
                <input
                  {...register('telefone')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="+55 11 99999-9999"
                />
                {errors.telefone && <p className="text-sm text-destructive mt-1">{errors.telefone.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Destino */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Para onde quer viajar?*
                </label>
                <select
                  {...register('destino')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                >
                  <option value="">Selecione...</option>
                  {destinoOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {errors.destino && <p className="text-sm text-destructive mt-1">{errors.destino.message}</p>}
              </div>

              {/* Tipo de Ajuda */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Gostaria da nossa ajuda?*
                </label>
                <select
                  {...register('tipoAjuda')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                >
                  <option value="">Selecione...</option>
                  {tipoAjudaOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                {errors.tipoAjuda && <p className="text-sm text-destructive mt-1">{errors.tipoAjuda.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {/* Período */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Período da viagem (mês/ano)
                </label>
                <input
                  {...register('periodoViagem')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="Ex: Junho/2025"
                />
              </div>

              {/* Duração */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Duração (nº de dias)
                </label>
                <input
                  {...register('duracao')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                  placeholder="Ex: 14 dias"
                />
              </div>

              {/* Ritmo */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Ritmo
                </label>
                <select
                  {...register('ritmo')}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                >
                  <option value="">Selecione...</option>
                  {ritmoOptions.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interesses */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-2">
                Interesses (selecione quantos quiser)
              </label>
              <div className="flex flex-wrap gap-2">
                {interesseOptions.map((interesse) => (
                  <button
                    key={interesse}
                    type="button"
                    onClick={() => toggleInteresse(interesse)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                      interesses.includes(interesse)
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {interesse}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Budget confortável (opcional)
              </label>
              <select
                {...register('budget')}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
              >
                <option value="">Selecione...</option>
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Mensagem */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                O que você está buscando para a sua viagem?*
              </label>
              <textarea
                {...register('mensagem')}
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                placeholder="Conte sobre seus sonhos para esta viagem, interesses especiais, grupo que viaja com você..."
              />
              {errors.mensagem && <p className="text-sm text-destructive mt-1">{errors.mensagem.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gold-500 text-foreground font-semibold rounded-lg hover:bg-gold-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  Enviar
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>

            <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground mt-4 text-center">
              <Shield className="w-4 h-4" />
              Seus dados ficam com a gente e serão usados apenas para montar sua proposta e te responder.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactFormSection;
