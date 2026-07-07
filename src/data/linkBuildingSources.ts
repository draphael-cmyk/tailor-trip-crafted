export type SourceCost = 'gratuito' | 'freemium' | 'pago';

export type SourceCategory =
  | 'consultas' // plataformas de consultas de jornalistas (estilo HARO)
  | 'viagem' // específicas do setor de viagem
  | 'social'; // busca em redes sociais

export interface LinkBuildingSource {
  id: string;
  name: string;
  url: string;
  cost: SourceCost;
  costNote: string;
  category: SourceCategory;
  region: string;
  description: string;
}

/**
 * Diretório curado de plataformas onde jornalistas pedem fontes
 * (estilo HARO) e outros canais sérios para conquistar backlinks.
 * Atualizado em julho/2026 — o HARO original encerrou em 2024;
 * a marca foi relançada pela Featured como newsletter.
 */
export const LINK_BUILDING_SOURCES: LinkBuildingSource[] = [
  {
    id: 'source-of-sources',
    name: 'Source of Sources (SOS)',
    url: 'https://www.sourceofsources.com',
    cost: 'gratuito',
    costNote: '100% gratuito',
    category: 'consultas',
    region: 'Global (inglês)',
    description:
      'Sucessor direto do HARO, criado pelo fundador original (Peter Shankman). Digest por e-mail 3x ao dia com pedidos de jornalistas. Melhor ponto de partida gratuito.',
  },
  {
    id: 'qwoted',
    name: 'Qwoted',
    url: 'https://www.qwoted.com',
    cost: 'freemium',
    costNote: 'Grátis: 2 pitches/mês · Pro ~US$ 99–149/mês',
    category: 'consultas',
    region: 'Global (foco EUA)',
    description:
      'Jornalistas verificados e taxa de conversão alta — menos spam que os demais. Vale monitorar diariamente mesmo no plano grátis.',
  },
  {
    id: 'featured',
    name: 'Featured.com',
    url: 'https://featured.com',
    cost: 'freemium',
    costNote: 'Plano grátis limitado; planos pagos',
    category: 'consultas',
    region: 'Global (inglês)',
    description:
      'Roundups de especialistas para veículos como Fortune, Fast Company e Yahoo. Você responde perguntas e as melhores respostas são publicadas com link.',
  },
  {
    id: 'haro-newsletter',
    name: 'HARO (relançado pela Featured)',
    url: 'https://www.helpareporter.com',
    cost: 'gratuito',
    costNote: 'Newsletter gratuita',
    category: 'consultas',
    region: 'Global (inglês)',
    description:
      'A marca HARO foi comprada pela Featured em 2025 e relançada como newsletter com 3 digests diários de pedidos de jornalistas.',
  },
  {
    id: 'sourcebottle',
    name: 'SourceBottle',
    url: 'https://www.sourcebottle.com',
    cost: 'freemium',
    costNote: 'Grátis · alertas instantâneos ~US$ 6/mês',
    category: 'consultas',
    region: 'Austrália/NZ + global',
    description:
      'Forte em lifestyle e viagem. Menor volume, mas concorrência também menor — bom custo-benefício para nicho de turismo.',
  },
  {
    id: 'help-a-b2b-writer',
    name: 'Help a B2B Writer',
    url: 'https://helpab2bwriter.com',
    cost: 'gratuito',
    costNote: '100% gratuito',
    category: 'consultas',
    region: 'Global (inglês)',
    description:
      'Pedidos de redatores B2B. Útil para pautas de empreendedorismo, turismo corporativo e marketing — não para viagem ao consumidor final.',
  },
  {
    id: 'responsesource',
    name: 'ResponseSource',
    url: 'https://www.responsesource.com',
    cost: 'pago',
    costNote: 'Assinatura paga (trial disponível)',
    category: 'consultas',
    region: 'Reino Unido',
    description:
      'Principal rede de pedidos de mídia do Reino Unido. Interessante se quisermos alcançar mídia de viagem britânica sobre a Alemanha.',
  },
  {
    id: 'journofinder',
    name: 'JournoFinder',
    url: 'https://journofinder.com',
    cost: 'freemium',
    costNote: 'Busca gratuita de pedidos',
    category: 'consultas',
    region: 'Global (inglês)',
    description:
      'Agregador: busca pedidos de jornalistas em várias plataformas ao mesmo tempo. Bom para não perder nada sem assinar tudo.',
  },
  {
    id: 'dot-star-media',
    name: 'Dot Star Media',
    url: 'https://www.dotstar.media',
    cost: 'freemium',
    costNote: 'Alertas gratuitos de #JournoRequest',
    category: 'consultas',
    region: 'Reino Unido + global',
    description:
      'Monitora pedidos de jornalistas no X/Twitter e envia alertas por palavra-chave (ex.: "Germany", "travel"). Automatiza a busca social.',
  },
  {
    id: 'journorequest-x',
    name: '#JournoRequest (X e Bluesky)',
    url: 'https://twitter.com/search?q=%23journorequest%20travel&f=live',
    cost: 'gratuito',
    costNote: 'Gratuito',
    category: 'social',
    region: 'Global',
    description:
      'Hashtag usada por jornalistas para pedir fontes em tempo real. Janela de resposta mais rápida de todas. Salvar buscas como "#journorequest travel" e "#journorequest Germany".',
  },
  {
    id: 'travmedia',
    name: 'TravMedia',
    url: 'https://www.travmedia.com',
    cost: 'pago',
    costNote: 'Rede profissional do setor (sob consulta)',
    category: 'viagem',
    region: 'Global — só turismo',
    description:
      'Maior rede que conecta profissionais de turismo a jornalistas de viagem. Pedidos de mídia específicos do setor e eventos IMM.',
  },
];
