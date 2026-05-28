import { CarColor, WheelOption, TechPackage, CarSpecs } from './types';

export const AETHER_SPECS: CarSpecs = {
  acceleration: '2.4s',
  topSpeed: '290 km/h',
  range: '680 km',
  power: '785 cv',
  battery: '100 kWh',
  chargingTime: '15 min'
};

export const CAR_COLORS: CarColor[] = [
  {
    id: 'titanium',
    name: 'Cinza Vulcão (Metálico)',
    hex: '#3f3f46',
    price: 0,
    imageFilter: 'brightness-125 contrast-100 hue-rotate-0 saturate-50',
    textColor: 'text-zinc-500'
  },
  {
    id: 'blue',
    name: 'Azul Netuno (Metálico)',
    hex: '#1e3a8a',
    price: 9500,
    imageFilter: 'brightness-90 contrast-110 saturate-150 hue-rotate-[190deg]',
    textColor: 'text-blue-500'
  },
  {
    id: 'white',
    name: 'Branco Pérola (Multicamadas)',
    hex: '#f4f4f5',
    price: 6000,
    imageFilter: 'brightness-150 contrast-90 saturate-0',
    textColor: 'text-zinc-100'
  },
  {
    id: 'red',
    name: 'Vermelho Karma (Exclusivo)',
    hex: '#991b1b',
    price: 12000,
    imageFilter: 'brightness-100 contrast-125 saturate-200 hue-rotate-[320deg]',
    textColor: 'text-red-500'
  }
];

export const WHEEL_OPTIONS: WheelOption[] = [
  {
    id: 'aero-20',
    name: 'Aero Sport 20"',
    size: '20 polegadas',
    price: 0,
    description: 'Projetadas para máxima eficiência aerodinâmica e maior autonomia.'
  },
  {
    id: 'vortex-21',
    name: 'Vortex Carbon 21"',
    size: '21 polegadas',
    price: 15000,
    description: 'Liga de alto desempenho com raios de fibra de carbono para aderência esportiva.'
  }
];

export const INTERIOR_OPTIONS = [
  {
    id: 'charcoal',
    name: 'Sintético Preto Charcoal',
    price: 0,
    description: 'Toque esportivo com acabamento em fibra de carbono reciclada.'
  },
  {
    id: 'alabaster',
    name: 'Sintético Branco Alabastro',
    price: 8000,
    description: 'Visual futurista ultralimpo com detalhes em madeira sustentável e clarabóia.'
  }
];

export const TECH_PACKAGES: TechPackage[] = [
  {
    id: 'standard-pilot',
    name: 'Autopilot Padrão',
    price: 0,
    description: 'Segurança ativa de última geração incluída de fábrica.',
    features: [
      'Controle de cruzeiro adaptativo inteligente (ACC)',
      'Frenagem automática de emergência traseira e frontal',
      'Permanência ativa em faixa com centralização de direção',
      'Monitoramento de pontos cegos nas câmeras'
    ]
  },
  {
    id: 'fsd-pilot',
    name: 'Direção Autônoma Avançada (Aether Pilot)',
    price: 28000,
    description: 'Navegação totalmente automatizada sob supervisão.',
    features: [
      'Navegação ativa piloto automática na estrada',
      'Troca autônoma de faixas inteligente e ultrapassagens',
      'Park Assist integrado (Estacionamento 100% autônomo)',
      'Smart Summon (O carro vai de encontro a você em estacionamentos)'
    ]
  }
];

export const TEST_DRIVE_LOCATIONS = [
  'São Paulo - Showroom Jardins (Av. Europa)',
  'Rio de Janeiro - Lounge Barra da Tijuca',
  'Belo Horizonte - Estúdio Savassi',
  'Curitiba - Espaço Batel',
  'Campinas - Showroom Alphaville'
];

export const FAQS = [
  {
    question: 'Qual é o prazo estimado de entrega do Aether GT?',
    answer: 'Atualmente, o tempo médio de produção e entrega alfandegária no Brasil é de 45 a 60 dias corridos a partir da confirmação do pedido e assinatura digital do contrato.'
  },
  {
    question: 'Como funciona a garantia do veículo e da bateria?',
    answer: 'Garantia total do veículo de fábrica por 4 anos ou 80.000 km. Para a bateria de alta voltagem e os motores de indução elétrica, oferecemos uma garantia extendida exclusiva de 8 anos ou 160.000 km, com garantia de integridade de capacidade de carga acima de 80%.'
  },
  {
    question: 'Como posso recarregar o carro em casa e na rua?',
    answer: 'Cada Aether GT acompanha um carregador residencial inteligente Aether Wallbox de 22 kW com instalação certificada inclusa. Na estrada, você tem acesso prioritário à Rede Supercharger Aether espalhada pelas principais rodovias, além de compatibilidade nativa com carregadores padrão CCS2.'
  },
  {
    question: 'Existem isenções fiscais para veículos elétricos no Brasil?',
    answer: 'Sim! Veículos 100% elétricos possuem isenção total de IPVA em diversos estados (como Paraná, Rio Grande do Sul e Rio de Janeiro) e desconto parcial em outros (como São Paulo e Minas Gerais), além de isenção total do rodízio municipal em capitais.'
  },
  {
    question: 'Posso financiar a compra do veículo?',
    answer: 'Com certeza! Oferecemos planos fiduciários diretos e parcerias com grandes bancos nacionais em até 60 parcelas com taxas subsidiadas a partir de 0,89% ao mês. Você também pode simular e submeter sua proposta de crédito diretamente na nossa calculadora integrada abaixo.'
  }
];
