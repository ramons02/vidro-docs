# Plano de implementação: HU-32

**Branch**: `032-hu-32-proteger-dados-pessoais-conforme-a-lgpd` | **Spec**: [spec.md](./spec.md)

## Resumo

Retrofit do Princípio V nas HUs 01 a 31, em três lançamentos para a produção: **A** (expandir, gravar nos dois formatos), **B** (preencher e verificar, sem versão nova) e **C** (somente cifrado, contração). Sem novas dependências: Java `javax.crypto` já em `CifradorCampo`, WebCrypto no navegador.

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

| Passo | Ação | Condição para seguir |
|---|---|---|
| 0 | Gerar a chave, guardar em dois lugares, definir no ambiente | Ensaio de guarda conferido (identificador igual) |
| 1 | Lançar A (V33_1 a V33_4, grava nos dois, lê cifrado com reserva no claro) | API sobe com canário válido |
| 2 | Rodar `preencher` | `pendentesMigracao` zero |
| 3 | Rodar `verificar` | Zero divergência; fase `VERIFICADO` |
| 4 | Observar até 7 dias | Sem erro de leitura nos logs |
| 5 | Cópia única fora da VPS (D15) | Cópia conferida |
| 6 | Lançar C (V33_9, só cifrado) | Teste de fumaça de login, busca e proposta |
| 7 | Descartar a cópia única após 7 dias | Sem ocorrência |

Retorno: antes do passo 6, voltar a imagem anterior; ela lê as colunas em claro, que seguem preenchidas porque A grava nos dois. Depois do passo 6, só pela cópia única.

## Riscos

- Perda da chave: irrecuperável (spec FR-012); mitigada por guarda dupla, canário e ensaio.
- Janela com dado em claro e cifrado juntos: limitada a 7 dias (FR-009).
- Gatilho de assinaturas: testar que `DELETE` e demais colunas continuam barrados.
- Desempenho da busca por nome: medir com 2.000 e 10.000 cadastros (SC-005).
- Base local do app: migração da cópia existente no aparelho (apagar e baixar de novo é aceito, exceto fila pendente).
