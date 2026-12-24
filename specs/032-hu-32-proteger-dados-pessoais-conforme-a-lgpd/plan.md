# Plano de implementação: HU-32

**Branch**: `032-hu-32-proteger-dados-pessoais-conforme-a-lgpd` | **Spec**: [spec.md](./spec.md)

## Resumo

Retrofit do Princípio V nas HUs 01 a 31. **Decisão final: a produção nasce com banco vazio, sem dado legado, e portanto sem passos de transição.** Não há lançamento A nem B: a versão final (antes lançamento C) já grava e lê só as colunas cifradas, e a contração `V34_6` roda sozinha pelo Flyway em banco vazio, sem exigir a fase `VERIFICADO`. Gravar o dado pessoal em claro, mesmo que por uma fase, violaria o Princípio V (constituição v1.5.0). O caminho em três lançamentos (A, B e C) fica descrito abaixo apenas para um banco legado que já tenha dado em claro. Sem novas dependências: Java `javax.crypto` já em `CifradorCampo`, WebCrypto no navegador.

## Contexto técnico

Java 25, Spring Boot, `JdbcTemplate`, Flyway, PostgreSQL; Next.js e TypeScript estrito; Caddy e Docker na `vidro-infra`. Testes: JUnit, MockMvc, Testcontainers, Vitest, Playwright, scripts de infra.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I | Atende: sem multiempresa; registro único de controle |
| II | Atende: dados offline cifrados e apagados ao sair; fila protegida |
| III | Atende: pt-BR, sem emoji, mensagens claras |
| IV | Atende: testes antes; ida e volta de cada coluna; sentinelas |
| V | É o objeto desta HU; cada exigência mapeada na spec |
| VI | Atende: rito completo; decisões listadas em `analise.md` |

## Fases

1. **Base de cifra** (API): `indices` com chave anterior, bytes, canário, `idChave`, cabeçalhos `no-store`, teste de logs com sentinelas. 2. **Migrações aditivas e gatilho** (V33_1 a V33_4). 3. **Repositórios do inventário** gravando nos dois formatos e lendo cifrado, com busca por POST e máscaras. 4. **Arquivos** cifrados. 5. **Comandos** `preencher`, `verificar`, `regravar`. 6. **Privacidade** (situação, solicitações, relatório, eliminação). 7. **App**: busca por POST, máscaras, "Mostrar", base local cifrada, saída com limpeza, cache v2, tela de privacidade. 8. **Infra**: chave, logs do PostgreSQL e do Caddy, roteiros. 9. **Ensaios** (migração, troca de chave, guarda) em carga sintética. 10. **Lançamento A, B e C** e contração.

## Ordem segura de implantação

**Produção nova (decisão final):** (0) gerar a chave, guardar em dois lugares e conferir o ensaio de guarda; (1) subir a versão final em banco vazio: o Flyway aplica as migrações até a `V34_6`, o canário grava o identificador da chave e a fase passa a `CONTRAIDO`; (2) teste de fumaça de login, cadastro, proposta, contrato, recibo, assinatura e agendamento. Sem `preencher`, sem `verificar`, sem observação de 7 dias, sem cópia única.

**Banco legado (só se existir dado em claro):** a tabela abaixo, com a `V34_6` no lugar da antiga contração. A `V34_6` se recusa a rodar em banco com dado em claro fora da fase `VERIFICADO` ou com linha em claro sem o par cifrado; os comandos `preencher`, `verificar` e `regravar` (`ComandoLgpd`) rodam com a versão anterior à final (a versão final apagaria o claro na subida) e valem só para esse caso.

| Passo | Ação | Condição para seguir |
|---|---|---|
| 0 | Gerar a chave, guardar em dois lugares, definir no ambiente | Ensaio de guarda conferido (identificador igual) |
| 1 | Lançar A (V33_1 a V33_4, grava nos dois, lê cifrado com reserva no claro) | API sobe com canário válido |
| 2 | Rodar `preencher` | `pendentesMigracao` zero |
| 3 | Rodar `verificar` | Zero divergência; fase `VERIFICADO` |
| 4 | Observar até 7 dias | Sem erro de leitura nos logs |
| 5 | Cópia única fora da VPS (D15) | Cópia conferida |
| 6 | Lançar a versão final (V34_6, só cifrado) | Teste de fumaça de login, busca e proposta |
| 7 | Descartar a cópia única após 7 dias | Sem ocorrência |

Retorno: antes do passo 6, voltar a imagem anterior; ela lê as colunas em claro, que seguem preenchidas porque A grava nos dois. Depois do passo 6, só pela cópia única.

## Riscos

- Perda da chave: irrecuperável (spec FR-012); mitigada por guarda dupla, canário e ensaio.
- Janela com dado em claro e cifrado juntos: limitada a 7 dias (FR-009).
- Gatilho de assinaturas: testar que `DELETE` e demais colunas continuam barrados.
- Desempenho da busca por nome: medir com 2.000 e 10.000 cadastros (SC-005).
- Base local do app: migração da cópia existente no aparelho (apagar e baixar de novo é aceito, exceto fila pendente).
