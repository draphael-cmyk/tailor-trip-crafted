import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Castle, Church, Mountain, Wine, Star } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

interface CityInfo {
  id: string;
  name: string;
  x: number;
  y: number;
  description: string;
  highlight: string;
  icon: 'castle' | 'church' | 'mountain' | 'wine' | 'star';
  category: string;
}

const cities: CityInfo[] = [
  { id: 'wurzburg', name: 'Würzburg', x: 38, y: 3, description: 'Ponto de partida da Rota Romântica. A Residência barroca é Patrimônio UNESCO, e a Ponte Velha sobre o Rio Main oferece vistas deslumbrantes dos vinhedos da Francônia.', highlight: 'Residência UNESCO • Vinhos da Francônia', icon: 'wine', category: 'Início da Rota' },
  { id: 'tauberbischofsheim', name: 'Tauberbischofsheim', x: 22, y: 10, description: 'Cidade encantadora no vale do Tauber, conhecida pelo castelo Kurmainzisches e pelo centro histórico medieval bem preservado.', highlight: 'Castelo Kurmainzisches', icon: 'castle', category: 'Vale do Tauber' },
  { id: 'lauda', name: 'Lauda-Königshofen', x: 42, y: 10, description: 'Região vinícola às margens do Tauber, onde vinhos da Francônia são produzidos há séculos em vinhedos ensolarados.', highlight: 'Vinhedos do Tauber', icon: 'wine', category: 'Vale do Tauber' },
  { id: 'bad-mergentheim', name: 'Bad Mergentheim', x: 18, y: 16, description: 'Antiga sede da Ordem Teutônica com castelo impressionante e parque termal. A cidade oferece história e bem-estar em perfeita harmonia.', highlight: 'Castelo da Ordem Teutônica', icon: 'castle', category: 'História' },
  { id: 'rottingen', name: 'Röttingen', x: 42, y: 14, description: 'A "Cidade dos Relógios de Sol" encanta com seus 25 relógios solares espalhados pelo centro histórico medieval.', highlight: '25 relógios de sol', icon: 'star', category: 'Curiosidade' },
  { id: 'creglingen', name: 'Creglingen', x: 42, y: 18, description: 'Abriga o famoso Altar de Tilman Riemenschneider na Igreja de Herrgott, uma obra-prima da escultura gótica em madeira.', highlight: 'Altar de Riemenschneider', icon: 'church', category: 'Arte Sacra' },
  { id: 'rothenburg', name: 'Rothenburg ob der Tauber', x: 42, y: 24, description: 'A joia mais famosa da rota! Muralhas medievais intactas, o icônico Plönlein, e o Museu do Crime Medieval. No Natal, o mercado é mágico.', highlight: 'Muralhas medievais • Plönlein • Natal', icon: 'castle', category: 'Cidade Medieval' },
  { id: 'schillingsfurst', name: 'Schillingsfürst', x: 55, y: 28, description: 'Castelo barroco no alto de uma colina com demonstrações de falcoaria e vistas panorâmicas do vale.', highlight: 'Castelo • Falcoaria', icon: 'castle', category: 'Castelo' },
  { id: 'feuchtwangen', name: 'Feuchtwangen', x: 30, y: 34, description: 'O claustro românico e o mercado na praça central fazem desta cidade uma parada encantadora e tranquila.', highlight: 'Claustro românico', icon: 'church', category: 'Patrimônio' },
  { id: 'dinkelsbuhl', name: 'Dinkelsbühl', x: 42, y: 39, description: 'A cidade que foi salva pelas crianças durante a Guerra dos 30 Anos. Casas enxaimel coloridas e muralhas perfeitamente preservadas.', highlight: 'Casas enxaimel • Kinderzeche', icon: 'castle', category: 'Cidade Medieval' },
  { id: 'wallerstein', name: 'Wallerstein', x: 52, y: 43, description: 'A cervejaria do príncipe e o Felsen (rocha) com vista panorâmica tornam esta pequena cidade uma parada surpreendente.', highlight: 'Cervejaria principesca', icon: 'star', category: 'Gastronomia' },
  { id: 'nordlingen', name: 'Nördlingen', x: 50, y: 46, description: 'Construída dentro de uma cratera de meteoro de 15 milhões de anos! A muralha circular está 100% preservada — a única na Alemanha.', highlight: 'Cratera de meteoro • Muralha completa', icon: 'star', category: 'Geologia' },
  { id: 'harburg', name: 'Harburg', x: 48, y: 50, description: 'Um dos castelos mais antigos e bem preservados do sul da Alemanha, dominando o vale do Wörnitz há mais de 900 anos.', highlight: 'Castelo de 900 anos', icon: 'castle', category: 'Castelo' },
  { id: 'donauworth', name: 'Donauwörth', x: 45, y: 54, description: 'Onde o Danúbio encontra o Wörnitz. A Reichsstraße, a rua principal colorida, é uma das mais bonitas da Baviera.', highlight: 'Confluência do Danúbio', icon: 'star', category: 'Rio Danúbio' },
  { id: 'augsburg', name: 'Augsburg', x: 42, y: 64, description: 'Cidade romana de 2.000 anos com a Fuggerei (o conjunto habitacional social mais antigo do mundo) e magnífica arquitetura renascentista.', highlight: 'Fuggerei • Patrimônio Romano', icon: 'castle', category: 'Cidade Imperial' },
  { id: 'landsberg', name: 'Landsberg am Lech', x: 48, y: 72, description: 'Centro histórico encantador às margens do rio Lech com a torre Schmalzturm, praça triangular e cascata no centro da cidade.', highlight: 'Rio Lech • Torre Schmalzturm', icon: 'star', category: 'Vila Encantadora' },
  { id: 'schongau', name: 'Schongau', x: 45, y: 78, description: 'Cidade murada no alto de uma colina com vistas dos Alpes. As muralhas medievais oferecem um passeio panorâmico inesquecível.', highlight: 'Muralhas com vista alpina', icon: 'castle', category: 'Panorama' },
  { id: 'wieskirche', name: 'Wieskirche', x: 40, y: 84, description: 'A Igreja de Wies, obra-prima do rococó bávaro e Patrimônio UNESCO. O interior é um dos mais belos da Europa.', highlight: 'UNESCO • Rococó bávaro', icon: 'church', category: 'Patrimônio UNESCO' },
  { id: 'schwangau', name: 'Schwangau', x: 35, y: 90, description: 'Lar dos castelos de Neuschwanstein e Hohenschwangau, lagos alpinos cristalinos e o cenário mais fotografado da Baviera.', highlight: 'Neuschwanstein • Lagos alpinos', icon: 'mountain', category: 'Castelos & Alpes' },
  { id: 'fussen', name: 'Füssen', x: 28, y: 95, description: 'O final mágico da Rota Romântica! Cidade medieval ao pé dos Alpes com o Mosteiro de St. Mang e o Castelo Alto sobre o rio Lech.', highlight: 'Final da Rota • Alpes bávaros', icon: 'mountain', category: 'Final da Rota' },
];

const iconMap = {
  castle: Castle,
  church: Church,
  mountain: Mountain,
  wine: Wine,
  star: Star,
};

const InteractiveMapSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityInfo | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const routePath = (() => {
    const pts = cities.map(c => ({ x: 60 + c.x * 4.2, y: 30 + c.y * 5.8 }));
    if (pts.length < 2) return '';
    const tension = 0.4;
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(i - 1, 0)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(i + 2, pts.length - 1)];
      const cp1x = p1.x + (p2.x - p0.x) * tension / 3;
      const cp1y = p1.y + (p2.y - p0.y) * tension / 3;
      const cp2x = p2.x - (p3.x - p1.x) * tension / 3;
      const cp2y = p2.y - (p3.y - p1.y) * tension / 3;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  })();

  // Compute popup position as percentages
  const getPopupStyle = (city: CityInfo): React.CSSProperties => {
    if (isMobile) return {};
    const svgX = 60 + city.x * 4.2;
    const svgY = 30 + city.y * 5.8;
    const pctX = (svgX / 380) * 100;
    const pctY = (svgY / 620) * 100;
    const onRight = pctX < 55;
    const top = Math.max(2, Math.min(pctY - 8, 65));
    const left = onRight ? pctX + 6 : pctX - 42;
    return { top: `${top}%`, left: `${Math.max(2, Math.min(left, 62))}%`, right: 'auto', bottom: 'auto' };
  };

  return (
    <section className="py-16 md:py-24 bg-cream-gradient">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Mapa Interativo
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Explore a Rota Romântica
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            De Würzburg a Füssen — 400 km de história, castelos e vilas medievais.
            Clique nas cidades para descobrir cada parada.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto relative"
        >
          <div className="bg-card rounded-2xl shadow-elevated p-4 md:p-8 border border-border overflow-hidden">
            {/* Map header */}
            <div className="flex items-center justify-between mb-4 md:mb-6">
              <div>
                <h3 className="font-serif text-xl md:text-2xl text-foreground">Romantische Straße</h3>
                <p className="text-sm text-muted-foreground">vom Main zu den Alpen</p>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Clique para explorar</span>
              </div>
            </div>

            {/* SVG Map */}
            <div ref={mapContainerRef} className="relative w-full" style={{ aspectRatio: '3/5' }}>
              <svg
                viewBox="0 0 380 620"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Elevation background gradient */}
                  <linearGradient id="elevationBg" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(40 33% 96%)" />
                    <stop offset="35%" stopColor="hsl(95 20% 92%)" />
                    <stop offset="65%" stopColor="hsl(90 22% 87%)" />
                    <stop offset="85%" stopColor="hsl(80 18% 82%)" />
                    <stop offset="100%" stopColor="hsl(35 25% 75%)" />
                  </linearGradient>
                  <linearGradient id="routeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(45 100% 45%)" />
                    <stop offset="50%" stopColor="hsl(35 60% 50%)" />
                    <stop offset="100%" stopColor="hsl(160 35% 25%)" />
                  </linearGradient>
                  {/* Snow gradient */}
                  <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                  {/* Mountain gradients */}
                  <linearGradient id="mtn1" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(90 20% 78%)" />
                    <stop offset="100%" stopColor="hsl(90 18% 82%)" />
                  </linearGradient>
                  <linearGradient id="mtn2" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(80 18% 70%)" />
                    <stop offset="100%" stopColor="hsl(85 15% 76%)" />
                  </linearGradient>
                  <linearGradient id="mtn3" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(35 30% 60%)" />
                    <stop offset="100%" stopColor="hsl(40 25% 68%)" />
                  </linearGradient>
                  <linearGradient id="mtn4" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="hsl(30 28% 50%)" />
                    <stop offset="100%" stopColor="hsl(35 25% 58%)" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="1" stdDeviation="2" floodOpacity="0.15" />
                  </filter>
                </defs>

                {/* Map background with elevation gradient */}
                <rect x="20" y="10" width="340" height="600" rx="16" fill="url(#elevationBg)" stroke="hsl(40 20% 88%)" strokeWidth="1" />

                {/* Contour lines — organic elevation curves, denser toward south */}
                <g opacity="0.35">
                  {/* Northern lowlands — sparse */}
                  <path d="M 40 120 Q 120 105, 190 115 Q 260 125, 340 110" fill="none" stroke="hsl(95 20% 82%)" strokeWidth="0.8" />
                  <path d="M 35 180 Q 100 165, 180 175 Q 270 190, 345 170" fill="none" stroke="hsl(95 18% 80%)" strokeWidth="0.8" />
                  {/* Mid region — moderate */}
                  <path d="M 30 260 Q 130 240, 200 255 Q 280 270, 350 250" fill="none" stroke="hsl(90 20% 78%)" strokeWidth="0.9" />
                  <path d="M 35 300 Q 110 285, 190 295 Q 270 310, 345 290" fill="none" stroke="hsl(85 18% 76%)" strokeWidth="0.9" />
                  <path d="M 30 340 Q 140 325, 210 335 Q 280 345, 350 330" fill="none" stroke="hsl(80 18% 74%)" strokeWidth="1.0" />
                  {/* Southern hills — denser */}
                  <path d="M 35 390 Q 100 375, 190 385 Q 260 395, 340 378" fill="none" stroke="hsl(70 18% 72%)" strokeWidth="1.0" />
                  <path d="M 30 420 Q 130 405, 200 415 Q 280 428, 350 410" fill="none" stroke="hsl(60 18% 70%)" strokeWidth="1.0" />
                  <path d="M 35 450 Q 110 438, 190 445 Q 270 455, 345 440" fill="none" stroke="hsl(50 20% 68%)" strokeWidth="1.1" />
                  <path d="M 30 480 Q 140 465, 210 475 Q 280 488, 350 470" fill="none" stroke="hsl(45 22% 66%)" strokeWidth="1.1" />
                  <path d="M 35 510 Q 100 498, 190 505 Q 260 515, 340 500" fill="none" stroke="hsl(40 22% 65%)" strokeWidth="1.2" />
                </g>

                {/* Rivers */}
                <g opacity="0.45">
                  {/* Main river (north) */}
                  <path d="M 25 40 Q 80 35, 130 50 Q 160 60, 200 48" fill="none" stroke="hsl(200 30% 75%)" strokeWidth="1.5" strokeLinecap="round" />
                  {/* Tauber river */}
                  <path d="M 200 48 Q 220 70, 210 100 Q 200 130, 230 165" fill="none" stroke="hsl(200 30% 75%)" strokeWidth="1.2" strokeLinecap="round" />
                  {/* Danube (east-west through center-south) */}
                  <path d="M 25 340 Q 100 330, 180 338 Q 260 348, 355 335" fill="none" stroke="hsl(200 30% 72%)" strokeWidth="1.8" strokeLinecap="round" />
                  {/* Lech river (south, flowing north) */}
                  <path d="M 195 600 Q 210 540, 220 480 Q 225 430, 240 390" fill="none" stroke="hsl(200 30% 75%)" strokeWidth="1.3" strokeLinecap="round" />
                </g>

                {/* Vineyard hints near Würzburg */}
                <g opacity="0.3" stroke="hsl(90 30% 60%)" strokeWidth="0.6">
                  <line x1="100" y1="38" x2="108" y2="38" />
                  <line x1="100" y1="41" x2="108" y2="41" />
                  <line x1="100" y1="44" x2="108" y2="44" />
                  <line x1="112" y1="36" x2="120" y2="36" />
                  <line x1="112" y1="39" x2="120" y2="39" />
                  <line x1="112" y1="42" x2="120" y2="42" />
                </g>

                {/* Tree clusters — small triangles in forested areas */}
                <g opacity="0.25" fill="hsl(140 30% 45%)">
                  {/* Northern forests */}
                  <polygon points="70,85 73,78 76,85" />
                  <polygon points="80,90 83,83 86,90" />
                  <polygon points="310,100 313,93 316,100" />
                  <polygon points="320,95 323,88 326,95" />
                  {/* Central forests */}
                  <polygon points="90,250 93,243 96,250" />
                  <polygon points="100,255 103,248 106,255" />
                  <polygon points="300,270 303,263 306,270" />
                  <polygon points="310,265 313,258 316,265" />
                  {/* Southern forests — denser */}
                  <polygon points="80,430 83,423 86,430" />
                  <polygon points="90,435 93,428 96,435" />
                  <polygon points="70,440 73,433 76,440" />
                  <polygon points="300,440 303,433 306,440" />
                  <polygon points="310,445 313,438 316,445" />
                  <polygon points="290,448 293,441 296,448" />
                  {/* Pre-Alps forests */}
                  <polygon points="80,500 83,493 86,500" />
                  <polygon points="70,505 73,498 76,505" />
                  <polygon points="310,500 313,493 316,500" />
                  <polygon points="300,508 303,501 306,508" />
                  <polygon points="90,510 93,503 96,510" />
                </g>

                {/* Alpine mountain range at bottom — layered ridges */}
                {/* Ridge 1 — far background, light green */}
                <path d="M 20 580 L 50 555 L 75 565 L 100 548 L 130 560 L 160 542 L 190 558 L 220 540 L 250 555 L 280 538 L 310 552 L 340 545 L 360 558 L 360 610 L 20 610 Z" fill="url(#mtn1)" opacity="0.6" />
                {/* Ridge 2 — mid background, sage */}
                <path d="M 20 588 L 45 562 L 70 575 L 95 555 L 125 568 L 155 548 L 180 565 L 210 545 L 240 560 L 265 542 L 295 558 L 325 548 L 350 562 L 360 570 L 360 610 L 20 610 Z" fill="url(#mtn2)" opacity="0.7" />
                {/* Ridge 3 — mid foreground, tan */}
                <path d="M 20 595 L 55 572 L 80 582 L 110 565 L 140 578 L 170 558 L 200 575 L 230 555 L 260 570 L 290 560 L 320 572 L 345 565 L 360 578 L 360 610 L 20 610 Z" fill="url(#mtn3)" opacity="0.8" />
                {/* Ridge 4 — foreground, dark brown */}
                <path d="M 20 600 L 40 585 L 65 592 L 90 578 L 120 590 L 150 575 L 175 588 L 205 572 L 235 585 L 260 578 L 285 588 L 315 580 L 340 590 L 360 582 L 360 610 L 20 610 Z" fill="url(#mtn4)" opacity="0.85" />

                {/* Snow caps on tallest peaks */}
                <g opacity="0.7">
                  <path d="M 160 542 L 155 548 L 165 548 Z" fill="white" />
                  <path d="M 220 540 L 215 547 L 225 547 Z" fill="white" />
                  <path d="M 280 538 L 275 545 L 285 545 Z" fill="white" />
                  <path d="M 210 545 L 205 552 L 215 552 Z" fill="white" opacity="0.5" />
                  <path d="M 265 542 L 260 549 L 270 549 Z" fill="white" opacity="0.5" />
                </g>

                <text x="190" y="608" fontSize="7" fill="hsl(0 0% 55%)" fontFamily="Inter, sans-serif" textAnchor="middle" fontStyle="italic">Alpes Bávaros</text>

                {/* Highway hints */}
                <text x="340" y="52" fontSize="7" fill="hsl(0 0% 70%)" fontFamily="Inter, sans-serif">A 3 Nürnberg</text>
                <text x="30" y="52" fontSize="7" fill="hsl(0 0% 70%)" fontFamily="Inter, sans-serif">A 3 Frankfurt</text>
                <text x="340" y="240" fontSize="7" fill="hsl(0 0% 70%)" fontFamily="Inter, sans-serif">A 6 Nürnberg</text>
                <text x="30" y="240" fontSize="7" fill="hsl(0 0% 70%)" fontFamily="Inter, sans-serif">A 6 Stuttgart</text>
                <text x="320" y="390" fontSize="7" fill="hsl(0 0% 70%)" fontFamily="Inter, sans-serif">A 8 München</text>

                {/* Route path - shadow */}
                <path
                  d={routePath}
                  fill="none"
                  stroke="hsl(0 0% 0%)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.06"
                  transform="translate(1, 2)"
                />

                {/* Route path - main */}
                <path
                  d={routePath}
                  fill="none"
                  stroke="url(#routeGrad)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Route path - highlight */}
                <path
                  d={routePath}
                  fill="none"
                  stroke="hsl(45 100% 70%)"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.4"
                />

                {/* City markers */}
                {cities.map((city) => {
                  const svgX = 60 + city.x * 4.2;
                  const svgY = 30 + city.y * 5.8;
                  const isSelected = selectedCity?.id === city.id;
                  const isHovered = hoveredCity === city.id;
                  const isMain = ['wurzburg', 'rothenburg', 'dinkelsbuhl', 'nordlingen', 'augsburg', 'schwangau', 'fussen', 'wieskirche'].includes(city.id);
                  const r = isMain ? 8 : 5.5;

                  return (
                    <g
                      key={city.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedCity(isSelected ? null : city)}
                      onMouseEnter={() => setHoveredCity(city.id)}
                      onMouseLeave={() => setHoveredCity(null)}
                    >
                      {isMain && (
                        <circle cx={svgX} cy={svgY} r={r + 4} fill="hsl(45 100% 45%)" opacity="0.15">
                          <animate attributeName="r" values={`${r + 2};${r + 8};${r + 2}`} dur="3s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.15;0.05;0.15" dur="3s" repeatCount="indefinite" />
                        </circle>
                      )}

                      <circle
                        cx={svgX}
                        cy={svgY}
                        r={isSelected || isHovered ? r + 2 : r}
                        fill={isSelected ? 'hsl(160 35% 25%)' : isHovered ? 'hsl(35 60% 50%)' : isMain ? 'hsl(45 100% 45%)' : 'hsl(35 50% 55%)'}
                        stroke="white"
                        strokeWidth={isMain ? 2.5 : 2}
                        filter="url(#shadow)"
                        style={{ transition: 'all 0.2s ease' }}
                      />

                      <circle cx={svgX} cy={svgY} r={isMain ? 3 : 2} fill="white" opacity="0.9" pointerEvents="none" />

                      <text
                        x={svgX + (city.x > 50 ? -(city.name.length * 3.5) - 12 : 12)}
                        y={svgY + 4}
                        fontSize={isMain ? '9' : '7.5'}
                        fontWeight={isMain ? '600' : '400'}
                        fill={isSelected ? 'hsl(160 35% 20%)' : isHovered ? 'hsl(35 50% 35%)' : 'hsl(0 0% 30%)'}
                        fontFamily="Inter, sans-serif"
                        style={{ transition: 'fill 0.2s ease' }}
                        pointerEvents="none"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}

                {/* Start/End labels */}
                <text x="60" y="24" fontSize="8" fontWeight="600" fill="hsl(160 35% 25%)" fontFamily="Inter, sans-serif" textAnchor="start">INÍCIO</text>
                <text x={60 + cities[cities.length - 1].x * 4.2} y={30 + cities[cities.length - 1].y * 5.8 + 18} fontSize="8" fontWeight="600" fill="hsl(160 35% 25%)" fontFamily="Inter, sans-serif" textAnchor="middle">FIM</text>
              </svg>

              {/* Info popup overlay — positioned next to city */}
              <AnimatePresence>
                {selectedCity && (
                  <motion.div
                    key={selectedCity.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className={`absolute z-10 bg-card rounded-xl shadow-elevated border border-border p-5 ${
                      isMobile ? 'bottom-4 left-4 right-4' : 'w-72'
                    }`}
                    style={!isMobile ? getPopupStyle(selectedCity) : undefined}
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedCity(null); }}
                      className="absolute top-3 right-3 p-1 rounded-full hover:bg-muted transition-colors"
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </button>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        {React.createElement(iconMap[selectedCity.icon], { className: 'w-4 h-4 text-primary' })}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium">{selectedCity.category}</span>
                        <h4 className="font-serif text-lg text-foreground leading-tight">{selectedCity.name}</h4>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {selectedCity.description}
                    </p>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
                      <Star className="w-3.5 h-3.5 fill-primary" />
                      {selectedCity.highlight}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t border-border text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-primary border-2 border-card" />
                Parada principal
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-gold-400 border-2 border-card" />
                Parada secundária
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-6 h-0.5 bg-gradient-to-r from-primary to-gold-500 rounded" />
                Rota Romântica
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveMapSection;
