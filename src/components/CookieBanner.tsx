import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Cookie } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    marketing: false,
    analytics: false,
    preferences: false,
    unclassified: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setTimeout(() => setIsVisible(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookie-consent', JSON.stringify(preferences));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="bg-card border border-border rounded-xl shadow-elevated p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Cookie className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-foreground/80 leading-relaxed">
                  Este site utiliza cookies para garantir que você tenha uma experiência 
                  personalizada. O Viagem Alemanha também poderá utilizá-los para permitir 
                  o início de sessões seguras, gravar os detalhes de seu início de sessão, 
                  funcionalidades das páginas, coletar estatísticas e oferecer conteúdos 
                  adequados aos seus interesses.
                </p>
                <a 
                  href="https://viagemalemanha.com/politica-de-privacidade/"
                  className="text-sm text-primary hover:underline mt-2 inline-block"
                >
                  Política de privacidade
                </a>

                {/* Advanced Options */}
                <div className="mt-4">
                  <button
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Configurações avançadas
                    {showAdvanced ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <AnimatePresence>
                    {showAdvanced && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4 pt-4 border-t border-border">
                          {[
                            { key: 'necessary', label: 'Necessary', disabled: true },
                            { key: 'marketing', label: 'Marketing', disabled: false },
                            { key: 'analytics', label: 'Analytics', disabled: false },
                            { key: 'preferences', label: 'Preferences', disabled: false },
                            { key: 'unclassified', label: 'Unclassified', disabled: false },
                          ].map((item) => (
                            <label 
                              key={item.key} 
                              className={`flex items-center gap-2 text-sm ${item.disabled ? 'opacity-60' : 'cursor-pointer'}`}
                            >
                              <input
                                type="checkbox"
                                checked={preferences[item.key as keyof typeof preferences]}
                                onChange={(e) => setPreferences(prev => ({
                                  ...prev,
                                  [item.key]: e.target.checked
                                }))}
                                disabled={item.disabled}
                                className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                              />
                              {item.label}
                            </label>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-3 mt-4">
                  <button
                    onClick={handleAccept}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    Entendi
                  </button>
                  {showAdvanced && (
                    <button
                      onClick={handleSavePreferences}
                      className="px-6 py-2 border border-border text-foreground rounded-lg text-sm font-medium hover:bg-muted transition-colors"
                    >
                      Save And Accept
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CookieBanner;
