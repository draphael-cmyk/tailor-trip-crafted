import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Clock, Check } from 'lucide-react';

interface QuizAnswer {
  destination: string[];
  rhythm: string;
  interests: string[];
  helpType: string;
  timing: string;
}

const DiagnosticQuizSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer>({
    destination: [],
    rhythm: '',
    interests: [],
    helpType: '',
    timing: '',
  });

  const questions = [
    {
      id: 'destination',
      title: 'Para onde você quer viajar?',
      type: 'multi',
      options: [
        'Alemanha',
        'Suíça',
        'Áustria',
        'Norte da Itália',
        'Combinação (Alemanha + Suíça + Áustria)',
        'Outros',
      ],
    },
    {
      id: 'rhythm',
      title: 'Qual é o seu perfil de ritmo?',
      type: 'single',
      options: [
        { value: 'leve', label: 'Leve (tempo para viver cada lugar)' },
        { value: 'moderado', label: 'Moderado (equilíbrio entre ver e respirar)' },
        { value: 'intenso', label: 'Intenso (aproveitar ao máximo, com eficiência)' },
      ],
    },
    {
      id: 'interests',
      title: 'O que mais te chama? (marque até 3)',
      type: 'multi-limited',
      limit: 3,
      options: [
        'Castelos e vilas históricas',
        'Alpes, lagos e natureza',
        'História (incl. Segunda Guerra)',
        'Mercados de Natal',
        'Gastronomia e vinhos (Mosel/Rheingau etc.)',
        'Automotivo (museus, bastidores, rotas)',
        'Cultura urbana (Berlim, Munique, Hamburgo…)',
      ],
    },
    {
      id: 'helpType',
      title: 'De qual ajuda você precisa?',
      type: 'single',
      options: [
        { value: 'complete', label: 'Viagem completa (cuidamos de tudo)' },
        { value: 'itinerary', label: 'Roteiro personalizado' },
        { value: 'guides', label: 'Guias locais em português' },
        { value: 'transport', label: 'Apenas transporte / transfers' },
      ],
    },
    {
      id: 'timing',
      title: 'Quando você pretende viajar?',
      type: 'single',
      options: [
        { value: '3months', label: 'Próximos 3 meses' },
        { value: '3-6months', label: '3 a 6 meses' },
        { value: '6-12months', label: '6 a 12 meses' },
        { value: 'undecided', label: 'Ainda estou definindo' },
      ],
    },
  ];

  const handleMultiSelect = (questionId: string, value: string, limit?: number) => {
    setAnswers((prev) => {
      const current = prev[questionId as keyof QuizAnswer] as string[];
      if (current.includes(value)) {
        return { ...prev, [questionId]: current.filter((v) => v !== value) };
      }
      if (limit && current.length >= limit) {
        return prev;
      }
      return { ...prev, [questionId]: [...current, value] };
    });
  };

  const handleSingleSelect = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const canProceed = () => {
    const q = questions[currentStep];
    const answer = answers[q.id as keyof QuizAnswer];
    if (q.type === 'multi' || q.type === 'multi-limited') {
      return (answer as string[]).length > 0;
    }
    return answer !== '';
  };

  const handleComplete = () => {
    const formSection = document.getElementById('contact-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <section id="diagnostic-quiz" className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 text-primary-foreground rounded-full text-sm font-medium mb-4">
              <Clock className="w-4 h-4" />
              Leva menos de 1 minuto
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-4">
              Faça seu diagnóstico em 60 segundos
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Responda rápido. No final, você já nos entrega o essencial para montar uma proposta coerente.
            </p>
          </motion.div>

          {/* Quiz Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-background rounded-2xl p-6 md:p-8 shadow-elevated"
          >
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">
                  Pergunta {currentStep + 1} de {questions.length}
                </span>
                <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-gold-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </div>

            {/* Question */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="font-serif text-xl md:text-2xl text-foreground mb-6">
                  {questions[currentStep].title}
                </h3>

                <div className="space-y-3">
                  {questions[currentStep].options.map((option, index) => {
                    const value = typeof option === 'string' ? option : option.value;
                    const label = typeof option === 'string' ? option : option.label;
                    const q = questions[currentStep];
                    const isSelected =
                      q.type === 'single'
                        ? answers[q.id as keyof QuizAnswer] === value
                        : (answers[q.id as keyof QuizAnswer] as string[]).includes(value);

                    return (
                      <button
                        key={index}
                        onClick={() =>
                          q.type === 'single'
                            ? handleSingleSelect(q.id, value)
                            : handleMultiSelect(q.id, value, (q as any).limit)
                        }
                        className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex items-center justify-between ${
                          isSelected
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <span className={`font-medium ${isSelected ? 'text-primary' : 'text-foreground/80'}`}>
                          {label}
                        </span>
                        {isSelected && (
                          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                            <Check className="w-4 h-4 text-primary-foreground" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between items-center mt-8 pt-6 border-t border-border">
              <button
                onClick={() => setCurrentStep((s) => s - 1)}
                disabled={currentStep === 0}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  currentStep === 0
                    ? 'text-muted-foreground cursor-not-allowed'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                Anterior
              </button>

              {currentStep < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentStep((s) => s + 1)}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    canProceed()
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  Próxima
                  <ChevronRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  disabled={!canProceed()}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    canProceed()
                      ? 'bg-gold-500 text-foreground hover:bg-gold-400'
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  }`}
                >
                  Ver minha proposta sob medida
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>

          <p className="text-center text-sm text-primary-foreground/60 mt-4">
            Sem compromisso. Quanto mais detalhes você compartilhar, mais precisa fica a sua proposta.
          </p>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticQuizSection;
