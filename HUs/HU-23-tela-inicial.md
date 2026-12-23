# HU-23: Ver a tela Início

**Como** Administrador,
**quero** ver um resumo da Arte Vidros assim que entro,
**para** saber como está o negócio e ir direto ao que preciso fazer.

**Módulo:** Início
**Fase:** MVP

## Critérios de aceite
1. **Dado** o usuário logado, **quando** a tela Início abrir, **então** mostra uma saudação com o nome e quatro indicadores: aprovado no mês, orçamentos abertos, a receber e obras em andamento.
2. **Dado** a tela, **quando** exibida, **então** traz atalhos para Orçamento, Calculadora, Cliente e Agenda.
3. **Dado** a tela, **quando** exibida, **então** mostra os últimos orçamentos com status e valor; ao tocar em um, ele abre.
4. **Dado** a tela, **quando** exibida, **então** mostra as próximas medições e instalações.
5. **Dado** o celular, **quando** a tela abrir, **então** os cartões ficam em uma coluna e a navegação fica embaixo; no tablet ficam em duas colunas, com menu lateral.
6. **Dado** o botão "+", **quando** tocado em qualquer tela, **então** abre um novo orçamento.

## Regras e observações
- Os indicadores são calculados a partir dos orçamentos aprovados e do financeiro.

## Fora do escopo
- Gráficos de comparação entre meses.

## Dependências
- HU-15, HU-19 e HU-20.
