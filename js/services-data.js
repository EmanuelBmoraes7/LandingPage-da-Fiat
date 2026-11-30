/* ==========================================================================
   services-data.js — Detailed information for each authorized Fiat service
   Source: Fiat Brasil (servicos.fiat.com.br), Stellantis service standards.
   ========================================================================== */

window.AUTOVIA_SERVICES = {
  revisao: {
    num: '01',
    title: 'Revisão programada',
    subtitle: 'Manutenção preventiva no padrão Fiat',
    description:
      'A única forma de garantir o funcionamento perfeito do seu veículo e manter a garantia de fábrica válida. Mais de 45 itens de segurança, conforto e desempenho são avaliados a cada revisão por mecânicos treinados na Stellantis, com equipamentos homologados e seguindo o manual do proprietário do seu modelo.',
    sections: [
      {
        heading: 'Quando fazer',
        type: 'list',
        items: [
          'Veículos flex: a cada 10.000 km ou 12 meses (o que ocorrer primeiro)',
          'Veículos diesel: a cada 20.000 km ou 12 meses',
          'Primeira revisão: agendar antes de completar 10.000 km',
          'Revisões críticas: 20.000 km e 60.000 km (esta inclui correia dentada)',
        ],
      },
      {
        heading: 'O que está incluído',
        type: 'list',
        items: [
          'Troca de óleo do motor e filtro de óleo',
          'Substituição do filtro de ar e filtro de combustível',
          'Inspeção completa de freios, discos, pastilhas e lonas',
          'Verificação de suspensão, direção e amortecedores',
          'Análise da bateria, alternador e sistema elétrico',
          'Conferência de fluidos (freio, arrefecimento, direção)',
          'Alinhamento e balanceamento das rodas',
          'Diagnóstico eletrônico via scanner Fiat',
        ],
      },
      {
        heading: 'Vantagens da revisão autorizada',
        type: 'list',
        items: [
          'Garantia de fábrica preservada',
          'Peças genuínas Fiat com nota fiscal e procedência',
          'Mecânicos com certificação Stellantis',
          'Parcelamento em até 4x sem juros',
          'Histórico oficial no sistema da fábrica (valoriza o carro na revenda)',
        ],
      },
    ],
    cta: 'Agendar revisão',
    whatsappMessage: 'Olá! Gostaria de agendar uma revisão programada para o meu Fiat.',
  },

  pecas: {
    num: '02',
    title: 'Peças genuínas',
    subtitle: 'Componentes originais Fiat com garantia',
    description:
      'Catálogo completo de peças desenvolvidas pela própria Fiat para cada modelo, com encaixe perfeito, durabilidade comprovada e garantia de fábrica. Diferente de peças paralelas ou similares, as peças genuínas seguem rigorosos testes de qualidade da Stellantis e protegem o valor de revenda do seu veículo.',
    sections: [
      {
        heading: 'O que oferecemos',
        type: 'list',
        items: [
          'Filtros (óleo, ar, combustível, cabine)',
          'Pastilhas e discos de freio originais',
          'Correias e tensores homologados',
          'Velas, bobinas e componentes de ignição',
          'Amortecedores, molas e itens de suspensão',
          'Itens elétricos: baterias, alternadores, sensores',
          'Peças de funilaria e acabamento',
          'Acessórios originais (tapetes, capas, racks)',
        ],
      },
      {
        heading: 'Por que escolher peças genuínas',
        type: 'list',
        items: [
          'Garantia de fábrica de 12 meses (ou mais, conforme item)',
          'Compatibilidade total com a eletrônica do veículo',
          'Procedência rastreável com nota fiscal Fiat',
          'Sem risco de comprometer a garantia do carro',
          'Mantêm o desempenho de origem do veículo',
          'Reduzem o risco de avarias futuras',
        ],
      },
      {
        heading: 'Consulta e orçamento',
        type: 'text',
        text:
          'Identificamos a peça correta pelo chassi do seu veículo, garantindo que você receba exatamente o que o modelo precisa. Solicite orçamento via WhatsApp informando o chassi ou placa.',
      },
    ],
    cta: 'Consultar peça',
    whatsappMessage: 'Olá! Preciso de um orçamento de peça genuína para meu Fiat. Pode me ajudar?',
  },

  alinhamento: {
    num: '03',
    title: 'Alinhamento e balanceamento',
    subtitle: 'Direção precisa e pneus com vida útil prolongada',
    description:
      'O alinhamento corrige a geometria das rodas e da suspensão, enquanto o balanceamento elimina vibrações no volante distribuindo o peso uniformemente em cada roda. Realizamos com equipamentos digitais 3D de última geração, calibrados para os parâmetros exatos de cada modelo Fiat.',
    sections: [
      {
        heading: 'Quando fazer',
        type: 'list',
        items: [
          'A cada 10.000 km ou junto à revisão programada',
          'Após trocar pneus, amortecedores ou peças de suspensão',
          'Quando o veículo "puxar" para um dos lados',
          'Se houver vibração no volante em velocidade',
          'Após passar por um buraco profundo ou bater em meio-fio',
          'Quando notar desgaste irregular nos pneus',
        ],
      },
      {
        heading: 'O que verificamos',
        type: 'list',
        items: [
          'Ângulos de cambagem, caster e convergência',
          'Estado das buchas, bandejas e pivôs',
          'Pressão e calibragem dos pneus',
          'Balanceamento estático e dinâmico das 4 rodas',
          'Conferência de torque das rodas',
        ],
      },
      {
        heading: 'Benefícios diretos',
        type: 'list',
        items: [
          'Aumento de até 30% na vida útil dos pneus',
          'Redução do consumo de combustível',
          'Direção mais estável e segura',
          'Menos desgaste de peças de suspensão',
          'Maior conforto nas viagens',
        ],
      },
    ],
    cta: 'Agendar serviço',
    whatsappMessage: 'Olá! Gostaria de agendar alinhamento e balanceamento para meu Fiat.',
  },

  oleos: {
    num: '04',
    title: 'Óleos e fluidos',
    subtitle: 'Produtos originais conforme especificação técnica',
    description:
      'Cada motor Fiat exige um óleo específico — viscosidade, certificações e formulação são definidos pela engenharia da Stellantis. Trabalhamos apenas com óleos Selenia (linha exclusiva Fiat) e fluidos homologados, aplicados nas quantidades e prazos exatos do manual do proprietário.',
    sections: [
      {
        heading: 'O que substituímos',
        type: 'list',
        items: [
          'Óleo do motor Selenia (sintético / semi-sintético, conforme modelo)',
          'Fluido de freio DOT 4',
          'Líquido de arrefecimento (radiador)',
          'Óleo da transmissão (manual ou CVT)',
          'Óleo da direção hidráulica',
          'Óleo do diferencial e da transferência (versões 4x4)',
          'Água do reservatório do limpador',
        ],
      },
      {
        heading: 'Periodicidade de troca',
        type: 'list',
        items: [
          'Óleo do motor: 10.000 km ou 12 meses',
          'Filtro de óleo: junto com o óleo',
          'Fluido de freio: 24 meses',
          'Líquido de arrefecimento: 5 anos ou 100.000 km',
          'Óleo do câmbio CVT: 60.000 km',
        ],
      },
      {
        heading: 'Por que usar Selenia',
        type: 'text',
        text:
          'Selenia é a marca de óleos desenvolvida pela própria Fiat (FCA Petronas Lubricants) e é o único óleo homologado para uso nos motores da linha. Usar óleos não homologados pode reduzir a vida útil do motor e cancelar a garantia.',
      },
    ],
    cta: 'Agendar troca',
    whatsappMessage: 'Olá! Quero agendar troca de óleo / fluidos para meu Fiat.',
  },

  financiamento: {
    num: '05',
    title: 'Financiamento Fiat',
    subtitle: 'Crédito facilitado com o banco da fábrica',
    description:
      'Trabalhamos diretamente com o Banco Stellantis e os principais bancos do mercado para oferecer as melhores condições de financiamento, consórcio e leasing. Simulação rápida, aprovação ágil e condições especiais para diversos perfis — incluindo bônus de fábrica em campanhas vigentes.',
    sections: [
      {
        heading: 'Linhas de crédito disponíveis',
        type: 'list',
        items: [
          'CDC (Crédito Direto ao Consumidor) — parcelas em até 60 meses',
          'Leasing — ideal para PJ, com benefícios fiscais',
          'Consórcio Fiat — sem juros, com sorteios e lances',
          'Financiamento com retorno (carta de crédito sobre o usado)',
          'Linha PCD — pessoas com deficiência, com isenção de IPI',
          'Linha Taxistas — condições exclusivas para profissionais',
          'Linha Rural — para produtores e cooperativas',
        ],
      },
      {
        heading: 'Vantagens',
        type: 'list',
        items: [
          'Aprovação em até 30 minutos no balcão',
          'Entrada a partir de 20% do valor',
          'Bônus de fábrica que reduz o saldo financiado',
          'Possibilidade de incluir seguro e acessórios no contrato',
          'Avaliação justa do seu usado como parte do pagamento',
        ],
      },
      {
        heading: 'Documentação necessária',
        type: 'list',
        items: [
          'RG, CPF e comprovante de residência',
          'Comprovante de renda dos últimos 3 meses',
          'CNH válida (para test drive e retirada)',
          'CRLV do veículo usado (em caso de troca)',
        ],
      },
    ],
    cta: 'Simular financiamento',
    whatsappMessage: 'Olá! Gostaria de simular um financiamento Fiat. Quais são as condições atuais?',
  },

  seminovos: {
    num: '06',
    title: 'Seminovos selecionados',
    subtitle: 'Veículos avaliados, periciados e com garantia',
    description:
      'Cada seminovo do nosso pátio passa por uma inspeção rigorosa de mais de 100 itens antes de ser exposto à venda — incluindo análise mecânica, elétrica, estrutural e de procedência. Apenas veículos aprovados em todos os critérios entram no estoque, garantindo a você um carro confiável e sem surpresas.',
    sections: [
      {
        heading: 'Nosso processo de seleção',
        type: 'list',
        items: [
          'Análise documental e de procedência (Detran / Renavam)',
          'Consulta de leilão, sinistro e gravames',
          'Inspeção mecânica completa em elevador',
          'Diagnóstico eletrônico via scanner',
          'Teste em pista com simulação de uso urbano e rodoviário',
          'Análise da estrutura e funilaria',
          'Reparos preventivos antes da exposição',
        ],
      },
      {
        heading: 'Garantias incluídas',
        type: 'list',
        items: [
          'Garantia de 3 meses no motor e câmbio (mínimo)',
          'Possibilidade de extensão de garantia por planos',
          'Direito de troca em até 7 dias',
          'Histórico de revisões disponível ao comprador',
          'Procedência declarada por escrito',
        ],
      },
      {
        heading: 'Vantagens de comprar conosco',
        type: 'list',
        items: [
          'Avaliação do seu veículo atual como parte do pagamento',
          'Financiamento no balcão com aprovação rápida',
          'Atendimento por consultores treinados na marca',
          'Pós-venda autorizado para todas as marcas',
          'Carros de outras marcas além de Fiat',
        ],
      },
    ],
    cta: 'Ver seminovos',
    whatsappMessage: 'Olá! Tenho interesse em conhecer os seminovos disponíveis. Podem me enviar o estoque?',
  },
};
