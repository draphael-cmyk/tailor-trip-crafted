import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-xl font-semibold mb-4">Viagem Alemanha</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Viagem Alemanha - Sua agência de viagens / DMC especializada em viagens 
              personalizadas privativas para viajantes de língua portuguesa na Alemanha, 
              na Suíça e na Áustria.
            </p>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a 
                  href="mailto:contato@viagemalemanha.com" 
                  className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  contato@viagemalemanha.com
                </a>
              </li>
              <li className="flex items-center gap-4 pt-2">
                <a 
                  href="https://www.facebook.com/viagemalemanha" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.instagram.com/viagemalemanha" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Nossa Rede */}
          <div>
            <h4 className="font-semibold mb-4">Nossa rede</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://viagemsuica.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Viagem Suíça
                </a>
              </li>
              <li>
                <a 
                  href="https://majesticgermany.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Majestic Germany
                </a>
              </li>
              <li>
                <a 
                  href="https://www.viagemhamburgo.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Viagem Hamburgo
                </a>
              </li>
            </ul>
          </div>

          {/* Links Importantes */}
          <div>
            <h4 className="font-semibold mb-4">Links importantes</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a 
                  href="https://viagemalemanha.com/politica-de-privacidade/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a 
                  href="https://viagemalemanha.com/impressum/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Impressum
                </a>
              </li>
              <li>
                <a 
                  href="https://viagemalemanha.com/blog/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a 
                  href="https://viagemalemanha.com/agencias/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Agências
                </a>
              </li>
              <li>
                <a 
                  href="https://viagemalemanha.com/entre-em-contato/" 
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  Entre em contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Selos/Associações */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-2 mx-auto">
                <span className="text-2xl">🏰</span>
              </div>
              <p className="text-xs text-primary-foreground/70 max-w-[150px]">
                Membro da Associação Alemã de Castelos (DBV)
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-2 mx-auto">
                <span className="text-2xl">🤝</span>
              </div>
              <p className="text-xs text-primary-foreground/70 max-w-[150px]">
                Membro da Associação de DMCS da Alemanha
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-primary-foreground/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/60">
            <p>©2025 Viagem Alemanha All Rights Reserved</p>
            <p>Desenvolvido por Viagem Alemanha</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
