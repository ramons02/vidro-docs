# Checklist de qualidade dos requisitos: HU-12 Montar orçamento com esquadria de alumínio

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-6) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem altura menor que o desconto, dízimas, 1 folha, marco sem meia esquadria e linha inativa
- [x] CHK003 Entidades (item de esquadria, corte, cor) estão no modelo de dados
- [x] CHK004 Não restam itens "A confirmar"; decisões estão em `analise.md`

## Clareza

- [x] CHK005 Fórmulas de marco, travessa e montante estão escritas com quantidade e ângulo
- [x] CHK006 Arredondamento (1 casa nas peças, 3 casas nos metros, 2 casas no dinheiro, HALF_UP) está explícito
- [x] CHK007 A precedência entre valores da linha e da tipologia está definida (FR-007)

## Consistência

- [x] CHK008 Nomes de tabelas, campos e rotas iguais em spec, modelo, contrato e tarefas
- [x] CHK009 O vetor V1 coincide entre spec, pesquisa, contrato e quickstart (19,92 m, R$ 1.668,96)
- [x] CHK010 A lista de corte gravada serve de entrada para a HU-17
- [x] CHK011 O congelamento combina com HU-07 CA-4 e a HU-11

## Segurança e privacidade

- [x] CHK012 Rotas exigem Administrador e o servidor ignora cortes e valores vindos do cliente
- [x] CHK013 Medidas e dados de cliente fora de log
- [x] CHK014 Exemplos usam apenas dados fictícios

## Mensurabilidade

- [x] CHK015 Critérios de sucesso verificáveis (vetores idênticos, 200 ms, sem rolagem horizontal, 0 diferenças)
- [x] CHK016 Cada requisito tem teste nas tarefas ou passo no quickstart

## Estilo do projeto

- [x] CHK017 Texto em português do Brasil e sem emoji
- [x] CHK018 Nenhum valor de linha fixo no código de produção (SC-005)
