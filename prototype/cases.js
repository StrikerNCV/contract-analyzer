// Contratos fictícios com duas páginas cada, usados nas duas condições do teste.
globalThis.contracts = {
  a: {
    name: 'Manutenção de equipamentos',
    pages: [
      ['A Oficina Exemplo prestará manutenção preventiva à Loja Modelo por seis meses.',
       'A prestadora entregará o relatório de manutenção até o dia 5 de cada mês.'],
      ['O atraso na entrega do relatório gera multa de R$ 200 por ocorrência.',
       'O contrato será renovado por seis meses, salvo aviso escrito com 30 dias de antecedência.'],
    ],
    findings: [
      ['Resumo', 'Manutenção preventiva por seis meses', 1, 0],
      ['Obrigações', 'A Oficina Exemplo deve entregar o relatório até o dia 5 de cada mês', 1, 1],
      ['Multas', 'Atraso no relatório gera multa de R$ 200 por ocorrência', 2, 0],
      ['Pontos de atenção', 'Renovação automática, salvo aviso com 30 dias de antecedência', 2, 1],
    ],
  },
  b: {
    name: 'Suporte técnico',
    pages: [
      ['A Central Exemplo prestará suporte técnico à Empresa Modelo por quatro meses.',
       'A prestadora entregará o relatório de chamados até o dia 8 de cada mês.'],
      ['O atraso na entrega do relatório gera multa de R$ 300 por ocorrência.',
       'O contrato será renovado por quatro meses, salvo aviso escrito com 45 dias de antecedência.'],
    ],
    findings: [
      ['Resumo', 'Suporte técnico por quatro meses', 1, 0],
      ['Obrigações', 'A Central Exemplo deve entregar o relatório até o dia 8 de cada mês', 1, 1],
      ['Multas', 'Atraso no relatório gera multa de R$ 300 por ocorrência', 2, 0],
      ['Pontos de atenção', 'Renovação automática, salvo aviso com 45 dias de antecedência', 2, 1],
    ],
  },
};
