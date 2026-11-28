# Diário #1 — Checkpoint 03 · Protótipo

O PRD v1 e as histórias dos encontros anteriores orientaram as telas. Discovery e aceite do POD seguem pendentes. A proteção da main foi informada por Nicholas e o tema e o repositório já foram registrados no Miro.

- [Protótipo HTML](../../prototype/README.md) com seleção simulada, confirmação, processamento cancelável, rejeição, resultado com fontes e encerramento.
- [ADR de design](../adr/0002-sistema-de-design.md) com sistema próprio em HTML e CSS.
- [Roteiro de teste](../../prototype/teste-usabilidade.md) com dois contratos fictícios e gabarito.

A interface e os documentos usam a mesma fonte de dados sintéticos. Faltam duas sessões com usuários reais, registro das observações e revisão por outro integrante com a CI verde. A tag checkpoint-03 deve identificar o snapshot da entrega.

## Verificação

Nicholas abriu o protótipo no navegador e relatou que o fluxo foi validado. O relato registra uma validação do protótipo. As sessões comparativas com tempo e acertos permanecem pendentes.

Na primeira execução, `node scripts/check.mjs` interpretou os parâmetros da URL de cada caso como parte do nome do arquivo. O README passou a apontar para o HTML e explicar como escolher o caso. A verificação local foi repetida com `node scripts/check.mjs`, `node --check` nos dois arquivos JavaScript e `git diff --cached --check`.

## Continuidade semanal

| Encontro | Artefatos |
| --- | --- |
| 01 · Times e desafio | POD e papéis propostos, Lean Canvas, hipótese e base de PRD e AGENTS |
| 02 · Produto | PRD v1, AI Canvas, MoSCoW e histórias. Discovery e aceite pendentes |
| 03 · Protótipo | Telas, ADR e diário. Sessões reais e revisão pendentes |
| 04 · Design C1/C2 | LikeC4, ADRs e walking skeleton com deploy e CI |
| 05 · MVP | Fluxo em URL pública, rastreabilidade, testes e eval na CI, diário #2 |
| 06 · Pitch | Demo na URL pública e material do pitch em Markdown e PDF |
