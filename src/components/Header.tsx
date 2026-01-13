import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { label: 'Nossos serviços', href: 'https://viagemalemanha.com/nossas-viagens-e-passeios/' },
    { label: 'Filosofia', href: 'https://viagemalemanha.com/nossa-filosofia/' },
    { label: 'Blog', href: 'https://viagemalemanha.com/blog/' },
    { label: 'Depoimentos', href: 'https://viagemalemanha.com/depoimentos-dos-nossos-viajantes/' },
    { label: 'Sobre Nós', href: 'https://viagemalemanha.com/quem-somos/' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `https://viagemalemanha.com/?s=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a 
              href="https://viagemalemanha.com/" 
              className="flex items-center gap-2 font-serif text-xl md:text-2xl font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              Viagem Alemanha
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://viagemalemanha.com/entre-em-contato/"
                className="ml-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Contato
              </a>
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-foreground/70 hover:text-primary transition-colors"
                aria-label="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-foreground/70 hover:text-primary transition-colors"
                aria-label="Buscar"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-foreground/70 hover:text-primary transition-colors"
                aria-label="Menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background lg:hidden"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <a 
                  href="https://viagemalemanha.com/" 
                  className="font-serif text-xl font-semibold text-primary"
                >
                  Viagem Alemanha
                </a>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-foreground/70 hover:text-primary transition-colors"
                  aria-label="Fechar menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <nav className="flex-1 overflow-auto p-4">
                <div className="flex flex-col gap-2">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="py-3 px-4 text-lg font-medium text-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                    >
                      {item.label}
                    </motion.a>
                  ))}
                  <motion.a
                    href="https://viagemalemanha.com/entre-em-contato/"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: menuItems.length * 0.05 }}
                    className="mt-4 py-3 px-4 bg-primary text-primary-foreground text-lg font-medium text-center rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Contato
                  </motion.a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute top-6 right-6 p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                aria-label="Fechar busca"
              >
                <X className="w-8 h-8" />
              </button>
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Digite sua busca e pressione Enter"
                  className="w-full bg-transparent border-b-2 border-primary-foreground/30 text-primary-foreground text-2xl md:text-3xl font-light py-4 placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground transition-colors"
                  autoFocus
                />
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
