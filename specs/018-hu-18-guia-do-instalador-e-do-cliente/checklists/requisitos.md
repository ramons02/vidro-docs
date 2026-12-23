# Checklist de qualidade dos requisitos: HU-18 Usar o guia do instalador e do cliente

**Finalidade**: validar clareza, completude e consistência dos requisitos antes de implementar.
**Criada em**: 2026-12-23
**Spec**: [../spec.md](../spec.md)

## Completude

- [x] CHK001 Todo critério de aceite da HU (CA-1 a CA-5) tem requisito funcional correspondente
- [x] CHK002 Casos de borda cobrem criação simultânea, falta de conexão, duplo toque, assinatura inválida e entrega definitiva
- [x] CHK003 As etapas estão escritas literalmente (7 do instalador com esquadria, 4 só com vidro, 5 do cliente)
- [x] CHK004 A pendência "assinatura encerra a obra" está decidida em `analise.md`

## Clareza

- [x] CHK005 "Obra concluída" está definida: muda a situação, não bloqueia recebimentos
- [x] CHK006 Condições para assinar estão explícitas (desenho, todas as etapas, sem entrega anterior)
- [x] CHK007 Mensagens ao usuário estão escritas literalmente

## Consistência

- [x] CHK008 Nomes de tabelas, rotas e campos iguais em spec, modelo, contrato e tarefas
- [x] CHK009 A leitura de `entregas_obra` pela HU-19 e pela HU-23 está descrita
- [x] CHK010 Uso offline coerente com a HU-22 (exige conexão)

## Segurança e privacidade

- [x] CHK011 Imagem da assinatura validada (PNG, até 200 KB) e fora de log
- [x] CHK012 Rotas de Administrador
- [x] CHK013 Nenhum dado real nos exemplos

## Mensurabilidade

- [x] CHK014 Critérios de sucesso verificáveis (tempo, persistência, rolagem, recusas da API, ausência em log)

## Estilo do projeto

- [x] CHK015 Textos em português do Brasil, sem emoji e sem menção a ferramentas geradoras
