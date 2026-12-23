# Guia rápido de validação: HU-08 Consultar a biblioteca de tipologias

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra`; as migrações `V8_1` e `V8_2` criam a tabela e a biblioteca de amostra.
2. Entrar no app com um administrador de teste (HU-01): `npm run dev` em `vidro-app`.
3. Cadastrar uma linha de alumínio pela HU-07 (por exemplo, Suprema 25, 38,00, 3 e 4).

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Mais, Tipologias | Cartões com desenho, nome e categoria das 12 tipologias (CA-1, FR-007) |
| 2 | Tocar em cada filtro: Todas, Minhas, Vidro temperado, Vidro comum, Alumínio | A lista mostra só a categoria escolhida, sem nova chamada de rede (CA-2, SC-002) |
| 3 | Filtro Alumínio | Faixa com a linha Suprema 25, preço e descontos (CA-3, FR-003) |
| 4 | Inativar a linha pela HU-07 e voltar ao filtro Alumínio | "Nenhuma linha de alumínio cadastrada." e atalho "Configurar linhas" (FR-003) |
| 5 | Filtro Minhas sem tipologias próprias | "Você ainda não cadastrou tipologias. Toque em "+ Nova tipologia"." (CA-5, FR-005) |
| 6 | Tocar em "Usar" no cartão Box frontal 2 folhas | Abre novo orçamento de vidro com a tipologia (CA-4, FR-004) |
| 7 | Tocar em "Usar" em Janela 4 folhas | Abre o item de esquadria com a tipologia (CA-4, FR-004) |
| 8 | Desligar a rede e recarregar a tela | A biblioteca e as linhas aparecem da cópia local (FR-009, SC-001) |
| 9 | Offline, tocar em "Usar" | Cria o rascunho local do orçamento (FR-009) |
| 10 | Conferir os desenhos | Número de folhas e modelo coerentes em todas as 12 (FR-006, SC-004) |
| 11 | Observar a largura da tela | Sem rolagem horizontal; filtros quebram linha (FR-012, SC-003) |

## Conferir pela API

```text
curl -i -H "Authorization: Bearer TOKEN" http://localhost:8080/api/tipologias
curl -i -X DELETE -H "Authorization: Bearer TOKEN" http://localhost:8080/api/tipologias/1
```
Esperado: 200 com 12 tipologias e depois 405 (FR-008, FR-010). Sem o cabeçalho, ambas dão 401.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
