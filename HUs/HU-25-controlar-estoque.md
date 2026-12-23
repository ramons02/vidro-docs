# HU-25: Controlar o estoque

**Como** Administrador,
**quero** registrar a entrada e a saída de perfis, vidros e acessórios,
**para** não faltar material e evitar desperdício.

**Módulo:** Produção
**Fase:** F2

## Critérios de aceite
1. **Dado** a tela Estoque, **quando** o administrador abri-la, **então** vê cada item com nome, unidade, quantidade atual e o mínimo.
2. **Dado** um item, **quando** o administrador registrar uma entrada ou uma saída, **então** a quantidade é atualizada e o movimento fica guardado com data.
3. **Dado** um item com quantidade igual ou abaixo do mínimo, **quando** a tela abrir, **então** o item aparece com a marca "Baixo" e um aviso no topo informa quantos itens estão abaixo do mínimo.
4. **Dado** a quantidade, **quando** uma saída deixaria o estoque negativo, **então** o sistema não permite.

## Regras e observações
- A confirmar: a saída de material é lançada manualmente ou automaticamente a partir do plano de corte aprovado.

## Fora do escopo
- Inventário com contagem e ajuste.
- Código de barras.

## Dependências
- HU-06 e HU-21.
