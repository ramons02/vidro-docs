# Checklist de qualidade dos requisitos: HU-16 Gerar o projeto para têmpera

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-4) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem orçamento sem têmpera, sem fornecedor, folga maior que a folha, vários fornecedores e duplo toque
- [x] CHK003 Entidades e dados necessários estão descritos (itens do projeto, envios, folgas da linha)
- [x] CHK004 A decisão sobre os descontos reais de vidro por linha está registrada em `analise.md`

## Clareza

- [x] CHK005 A fórmula da medida do vidro está escrita passo a passo com exemplo numérico
- [x] CHK006 Arredondamento e casas decimais estão definidos (1 casa nas medidas, 2 na área, `HALF_UP`)
- [x] CHK007 Mensagens exibidas ao usuário estão escritas literalmente

## Consistência

- [x] CHK008 Nomes de campos e rotas iguais em spec, modelo de dados, contrato e tarefas
- [x] CHK009 A medida da folha reutiliza o cálculo da HU-12 sem duplicá-lo
- [x] CHK010 O envio exige conexão em todos os documentos, coerente com a HU-22

## Cálculo crítico (Princípio IV)

- [x] CHK011 Folgas parametrizadas por linha, nunca fixas no código
- [x] CHK012 Testes do cálculo vêm antes da implementação nas tarefas
- [x] CHK013 Nenhum `double` ou `float` em medida ou área (SC-005)
- [x] CHK018 Folgas de vidro guardadas por item para o projeto aberto não mudar quando a linha mudar (FR-015, SC-006)

## Segurança e privacidade

- [x] CHK014 Rotas de Administrador e dados do cliente fora de log
- [x] CHK015 Nenhum dado real nos exemplos

## Mensurabilidade

- [x] CHK016 Critérios de sucesso são verificáveis (tempo, milímetro, rolagem, área do PDF)

## Estilo do projeto

- [x] CHK017 Textos em português do Brasil, sem emoji e sem menção a ferramentas geradoras
