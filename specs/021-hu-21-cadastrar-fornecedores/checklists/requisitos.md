# Checklist de qualidade dos requisitos: HU-21 Cadastrar fornecedores

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-4) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem nome repetido, contato, prazo, inativo vinculado, duplo toque e rede
- [x] CHK003 Entidades e dados necessários estão descritos (fornecedor, categoria, vínculo)
- [x] CHK004 Decisões sobre categorias, contato e remoção estão registradas em `analise.md`

## Clareza

- [x] CHK005 Cada mensagem exibida ao usuário está escrita literalmente
- [x] CHK006 O termo "em uso" tem definição (material ativo vinculado)
- [x] CHK007 Limites numéricos (120 caracteres, prazo 0 a 365, 10 ou 11 dígitos) estão explícitos

## Consistência

- [x] CHK008 Nomes de tabela, coluna e rota iguais em spec, modelo, contrato e tarefas
- [x] CHK009 A FK para `fornecedores` está na migração da HU maior (V21_2) e não na HU-06
- [x] CHK010 Cadastro exige conexão de forma coerente com a HU-22 e a constituição

## Segurança e privacidade

- [x] CHK011 Rotas protegidas por perfil Administrador, inclusive as herdadas
- [x] CHK012 Telefone e WhatsApp fora dos logs
- [x] CHK013 Exemplos usam dados fictícios

## Mensurabilidade

- [x] CHK014 Critérios de sucesso são verificáveis (tempo, rolagem, logs, 409)
- [x] CHK015 Cada requisito pode ser reprovado por teste descrito no quickstart ou nas tarefas

## Estilo do projeto

- [x] CHK016 Textos em português do Brasil, sem emoji e sem menção a ferramentas de IA
