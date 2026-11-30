/* ==========================================================================
   models-data.js — Complete data for each Fiat model
   Sources: Fiat Brasil, Stellantis Media, Webmotors, FIPE. Specs are public.
   ========================================================================== */

window.AUTOVIA_MODELS = {
  pulse: {
    name: 'Pulse',
    category: 'SUV compacto',
    price: 'A partir de R$ 101.990',
    image: 'images/pulse.jpg',
    description:
      'O primeiro SUV compacto produzido no Brasil pela Fiat. O Pulse 2026 chega com facelift, novos equipamentos e a única motorização híbrida leve da categoria. Combina o estilo italiano, posição de dirigir elevada e tecnologias de assistência (ADAS) em um SUV pensado para o dia a dia urbano e viagens.',
    specs: {
      'Motor (entrada)': '1.3 Firefly Flex',
      'Potência': '107 cv (etanol)',
      'Torque': '13,7 kgfm',
      'Câmbio': 'Manual 5 marchas / CVT',
      'Porta-malas': '370 litros',
      'Comprimento': '4.095 mm',
      'Tanque': '45 litros',
      'Consumo (gasolina)': '12,6 km/L cidade · 14,5 km/L estrada',
    },
    versions: [
      { name: 'Pulse Drive 1.3 MT', detail: 'Versão de entrada, manual' },
      { name: 'Pulse Drive 1.3 CVT', detail: 'Automático CVT' },
      { name: 'Pulse Turbo 200 AT', detail: '130 cv, CVT' },
      { name: 'Pulse Audace T200 Hybrid', detail: 'Híbrido leve, CVT' },
      { name: 'Pulse Impetus T200 Hybrid', detail: 'Topo de linha híbrido' },
      { name: 'Pulse Abarth T270', detail: 'Esportivo, 185 cv, 0–100 em 7,6s' },
    ],
    highlights: [
      'Único SUV compacto híbrido do segmento',
      'Pacote ADAS com frenagem autônoma e assistente de faixa',
      'Multimídia até 10,1" com Apple CarPlay e Android Auto sem fio',
      'Painel 100% digital nas versões superiores',
      'Pulse Abarth: 0–100 km/h em 7,6 segundos',
    ],
  },

  fastback: {
    name: 'Fastback',
    category: 'SUV coupé',
    price: 'A partir de R$ 119.990',
    image: 'images/fastback.jpg',
    description:
      'O primeiro SUV coupé da Fiat no Brasil. Une o porte e a robustez de um SUV à silhueta esportiva inspirada nos coupés italianos. O Fastback 2026 oferece motorização turbo de série em toda a linha, painel digital e pacote ADAS completo nas versões superiores. Carro de identidade marcante, voltado a quem busca presença e desempenho.',
    specs: {
      'Motor (entrada)': '1.0 Turbo 200 Flex',
      'Potência': '130 cv (etanol)',
      'Torque': '20,4 kgfm',
      'Câmbio': 'CVT (7 marchas simuladas)',
      '0–100 km/h': '9,7s (Turbo 200) · 7,9s (Abarth)',
      'Porta-malas': '600 litros',
      'Comprimento': '4.429 mm',
      'Tanque': '47 litros',
    },
    versions: [
      { name: 'Fastback Turbo 200', detail: 'Entrada, CVT' },
      { name: 'Fastback Audace T200 Hybrid', detail: 'Híbrido leve' },
      { name: 'Fastback Impetus T200 Hybrid', detail: 'Topo de linha híbrido' },
      { name: 'Fastback Abarth T270', detail: 'Esportivo, 185 cv' },
    ],
    highlights: [
      'Maior porta-malas do segmento: 600 litros',
      'Versões híbridas leves (MHEV) reduzem consumo na cidade',
      'ADAS de série na Impetus',
      'Versão Abarth com escape esportivo e suspensão rebaixada',
      'Teto solar panorâmico fixo na versão Abarth',
    ],
  },

  toro: {
    name: 'Toro',
    category: 'Picape média',
    price: 'A partir de R$ 142.490',
    image: 'images/toro.jpg',
    description:
      'A picape que redefiniu o segmento médio no Brasil. A Toro combina robustez de uma picape com o conforto e o equipamento de um SUV. Disponível com motorização turbo flex e turbodiesel 4x4, atende tanto ao uso urbano quanto ao trabalho pesado e à aventura off-road.',
    specs: {
      'Motor flex': '1.3 Turbo 270 Flex · 180 cv',
      'Motor diesel': '2.2 Multijet Turbodiesel · 200 cv',
      'Torque (diesel)': '45,9 kgfm',
      'Câmbio': 'AT6 (flex) / AT9 (diesel)',
      'Tração': 'Dianteira (flex) / 4x4 (diesel)',
      'Caçamba': '937 litros · capacidade 650 kg',
      'Comprimento': '4.915 mm',
      'Tanque (diesel)': '60 litros',
    },
    versions: [
      { name: 'Toro Endurance T270 Flex AT6', detail: 'Entrada' },
      { name: 'Toro Freedom T270 Flex AT6', detail: 'Intermediária' },
      { name: 'Toro Volcano T270 Flex AT6', detail: 'Completa' },
      { name: 'Toro Ranch 2.2 Turbodiesel 4x4 AT9', detail: 'Topo de linha diesel' },
    ],
    highlights: [
      'Versão Ranch 4x4 turbodiesel com 200 cv',
      'Caçamba de 937 litros, a maior da categoria',
      'Capacidade de tração de até 1 tonelada',
      'Central multimídia 10,1" com conectividade sem fio',
      'Pacote ADAS completo nas versões superiores',
    ],
  },

  strada: {
    name: 'Strada',
    category: 'Picape compacta',
    price: 'A partir de R$ 132.990',
    image: 'images/strada.jpg',
    description:
      'A picape mais vendida do Brasil, ano após ano. A Strada combina a eficiência do motor 1.3 flex (aspirado ou turbo) com a versatilidade da caçamba e a robustez da Fiat. Disponível em configurações cabine simples e cabine dupla, atende do produtor rural ao motorista urbano que precisa de espaço de carga.',
    specs: {
      'Motor (entrada)': '1.3 Firefly Flex · 109 cv',
      'Motor turbo': '1.0 Turbo 200 Flex · 130 cv',
      'Câmbio': 'Manual 5 marchas / CVT',
      'Carga útil': '650 kg (cabine dupla)',
      'Caçamba': '844 litros',
      'Comprimento': '4.535 mm',
      'Tanque': '55 litros',
      'Consumo (etanol)': '8,2 km/L cidade · 9,5 km/L estrada',
    },
    versions: [
      { name: 'Strada Endurance Cabine Simples', detail: 'Versão básica de trabalho' },
      { name: 'Strada Endurance Cabine Dupla', detail: '5 lugares' },
      { name: 'Strada Freedom CD', detail: 'Intermediária CD' },
      { name: 'Strada Volcano CD', detail: 'Completa CD' },
      { name: 'Strada Ranch Turbo 200', detail: 'Topo de linha turbo' },
      { name: 'Strada Ultra Turbo 200', detail: 'Esportiva turbo' },
    ],
    highlights: [
      'Picape mais vendida do Brasil há 4 anos consecutivos',
      'Versão turbo com 130 cv e câmbio CVT',
      'Multimídia 10,1" e painel digital nas versões superiores',
      'Robustez de Fiat com manutenção acessível',
      'Cabine dupla com espaço real para 5 ocupantes',
    ],
  },

  cronos: {
    name: 'Cronos',
    category: 'Sedã compacto',
    price: 'A partir de R$ 99.990',
    image: 'images/cronos.jpg',
    description:
      'O sedã compacto da Fiat. O Cronos entrega o que se espera de um sedã: bom espaço interno, porta-malas generoso e direção confortável. A linha 2026 ganhou novos equipamentos de série e mantém o motor Firefly flex confiável, com opções aspirada e câmbio automático.',
    specs: {
      'Motor (entrada)': '1.0 Firefly Flex · 75 cv',
      'Motor intermediário': '1.3 Firefly Flex · 109 cv',
      'Câmbio': 'Manual 5 marchas / CVT',
      'Porta-malas': '525 litros',
      'Comprimento': '4.371 mm',
      'Tanque': '48 litros',
      'Consumo (etanol)': '8,7 km/L cidade · 10,0 km/L estrada',
      'Bagageiro': 'Maior da categoria',
    },
    versions: [
      { name: 'Cronos 1.0 Flex', detail: 'Versão de entrada' },
      { name: 'Cronos Drive 1.0 Flex', detail: 'Intermediária' },
      { name: 'Cronos Drive 1.3 Flex MT', detail: 'Manual' },
      { name: 'Cronos Drive 1.3 Flex CVT', detail: 'Automática CVT' },
      { name: 'Cronos S-Design 1.3 CVT', detail: 'Completa' },
    ],
    highlights: [
      'Maior porta-malas da categoria: 525 litros',
      'Multimídia 8,4" com Android Auto e CarPlay',
      'Piloto automático nas versões intermediárias',
      'Manutenção econômica e ampla rede de peças',
      'Conforto e estabilidade para viagens em família',
    ],
  },

  argo: {
    name: 'Argo',
    category: 'Hatch compacto',
    price: 'A partir de R$ 88.990',
    image: 'images/argo.jpg',
    description:
      'O hatch compacto que une design moderno, motorização eficiente e equipamento generoso. O Argo é uma opção sólida para quem busca um carro versátil para o dia a dia urbano e viagens pontuais. Disponível em versões aspiradas (1.0 e 1.3) com câmbio manual ou automático CVT.',
    specs: {
      'Motor (entrada)': '1.0 Firefly Flex · 75 cv',
      'Motor intermediário': '1.3 Firefly Flex · 109 cv',
      'Câmbio': 'Manual 5 marchas / CVT',
      'Porta-malas': '300 litros',
      'Comprimento': '3.997 mm',
      'Tanque': '48 litros',
      'Consumo (etanol)': '8,7 km/L cidade · 10,2 km/L estrada',
      'Suspensão': 'McPherson dianteira / eixo de torção',
    },
    versions: [
      { name: 'Argo 1.0 Flex', detail: 'Versão de entrada' },
      { name: 'Argo Drive 1.0 Flex', detail: 'Intermediária' },
      { name: 'Argo Endurance 1.3 Flex', detail: 'Equipamento ampliado' },
      { name: 'Argo Trekking 1.3 Flex', detail: 'Visual aventureiro' },
      { name: 'Argo Drive 1.3 CVT', detail: 'Automática' },
    ],
    highlights: [
      'Design moderno com estilo italiano',
      'Versão Trekking com visual aventureiro e altura elevada',
      'Multimídia com espelhamento de smartphone',
      'Baixo custo de manutenção',
      'Boa relação custo-benefício para o segmento',
    ],
  },

  mobi: {
    name: 'Mobi',
    category: 'Hatch popular',
    price: 'A partir de R$ 69.990',
    image: 'images/mobi.jpg',
    description:
      'O carro de entrada mais acessível da Fiat. Compacto por fora e surpreendentemente espaçoso por dentro, o Mobi é a porta de entrada para o universo zero-quilômetro. Com motor 1.0 Firefly eficiente e baixíssimo custo de manutenção, é a escolha racional para o primeiro carro, motoristas de aplicativo e uso urbano intenso.',
    specs: {
      'Motor': '1.0 Firefly Flex',
      'Potência': '75 cv (etanol)',
      'Torque': '10,9 kgfm',
      'Câmbio': 'Manual 5 marchas',
      'Porta-malas': '235 litros',
      'Comprimento': '3.566 mm',
      'Tanque': '47 litros',
      'Consumo (gasolina)': '14,7 km/L cidade · 16,4 km/L estrada',
    },
    versions: [
      { name: 'Mobi Like 1.0 Flex', detail: 'Versão de entrada' },
      { name: 'Mobi Trekking 1.0 Flex', detail: 'Visual aventureiro' },
    ],
    highlights: [
      'O carro 0km mais barato da Fiat',
      'Consumo até 16,4 km/L com gasolina',
      'Ideal para primeiro carro ou motoristas de aplicativo',
      'Manutenção econômica com peças de baixo custo',
      'Surpreendente espaço interno para o segmento',
    ],
  },
};
