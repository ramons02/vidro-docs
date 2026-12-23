# Checklist de qualidade dos requisitos: HU-09 Cadastrar tipologia própria

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-7) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem nome vazio e repetido, folhas fora da faixa, sem linha ativa, troca de linha e de categoria, desconto maior que o vão, offline, toque duplo e linha inativada
- [x] CHK003 A entidade e a prévia da lista de corte estão descritas
- [x] CHK004 Não há decisão pendente; as lacunas (edição, nome único, valores copiados, exclusão, offline) têm decisão em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 Fórmulas da lista de corte, arredondamento (1 casa, HALF_UP) e vão de exemplo (200 x 120 cm) estão explícitos
- [x] CHK007 Valores padrão do formulário estão definidos (FR-002)

## Consistência

- [x] CHK008 Nomes de tabela, campos, rotas e categorias iguais aos da HU-08 e da HU-07
- [x] CHK009 Vetores de teste coerentes com os da HU-12 (P1, P3 a P6 equivalem a V1, V3 a V6)
- [x] CHK010 A migração `V9_1` não tem chave estrangeira; só cria índice sobre tabela da HU-08

## Segurança e privacidade

- [x] CHK011 Rotas de escrita protegidas por perfil Administrador; `propria` definido só pela API
- [x] CHK012 Nenhum dado pessoal nos exemplos

## Mensurabilidade

- [x] CHK013 Critérios de sucesso são verificáveis (tempo, vetores, ausência de rolagem)
- [x] CHK014 Cada requisito pode ser reprovado por um teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK015 Textos em português do Brasil, sem emoji
