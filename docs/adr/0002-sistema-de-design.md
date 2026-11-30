# ADR 0002 — Sistema de design do protótipo

Status: adotado no protótipo. Revisão do POD pendente.

## Contexto

A interface precisa distinguir resumo, obrigações, multas e pontos de atenção e dar acesso ao trecho e à página de cada achado.

## Decisão

Adotar um sistema próprio em [CSS local](../../prototype/style.css) com elementos HTML nativos. Usar fundo claro, ações em verde-escuro, tipografia do sistema e painéis brancos para agrupar informações. Padronizar seleção, botões, mensagens e diálogo de fonte. A interface usa rótulos explícitos, foco visível e uma coluna em telas estreitas.

## Alternativas e consequências

Bootstrap ofereceria mais componentes prontos. O CSS local permite abrir o protótipo offline, sem dependências externas. O POD mantém os componentes e revisa sua adequação após as sessões. A stack do MVP será decidida em etapa posterior.
