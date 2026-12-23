# Guia rápido de validação: HU-07 Configurar linhas de alumínio

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Ter um administrador de teste (HU-01) e entrar no app: `npm run dev` em `vidro-app`.
3. Abrir "Mais" e entrar em "Linhas de alumínio".

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir a tela sem linhas | "Nenhuma linha cadastrada. Toque em Nova linha para começar." (CA-1) |
| 2 | Nova linha: Suprema 25, 38,00, 3, 4 e Salvar | A linha aparece com R$ 38,00, 3 cm e 4 cm (CA-1, CA-2) |
| 3 | Cadastrar também Gold 30 (52,00; 3,5; 4,5) | Lista em ordem alfabética (FR-001) |
| 4 | Digitar -1 em trespasse | "O trespasse não pode ser negativo." e não salva (CA-3) |
| 5 | Digitar -1 em desconto | "O desconto não pode ser negativo." (CA-3) |
| 6 | Salvar com preço 0 | "Informe um preço maior que zero." |
| 7 | Cadastrar "suprema 25" de novo | "Já existe uma linha com esse nome." |
| 8 | Digitar 3,55 em trespasse | O campo não aceita a segunda casa decimal (FR-005) |
| 9 | Editar o desconto de Suprema 25 para 4,5 | A lista mostra 4,5 cm (CA-4) |
| 10 | Tocar em Remover e confirmar | Aviso de inativação; a linha sai da lista e aparece em "Mostrar inativas" (CA-5) |
| 11 | Reativar a linha | Volta à lista ativa |
| 12 | Desligar a rede e abrir a tela | Lista de ativas visível; Nova linha, Editar e Remover avisam "Sem conexão. Conecte-se para alterar as linhas." (FR-012) |
| 13 | Tocar duas vezes rápido em Salvar | Uma única linha é criada (FR-014) |

## Conferir pela API

```text
curl -i -H "Authorization: Bearer TOKEN" http://localhost:8080/api/linhas-aluminio
curl -i -X DELETE -H "Authorization: Bearer TOKEN" http://localhost:8080/api/linhas-aluminio/1
```
Esperado: o primeiro devolve 200 com a lista; o segundo devolve 405 (FR-008). Sem o cabeçalho, ambos devolvem 401.

## Conferir os valores gravados

- Cadastrar 38,00 e 3,5 e ler de volta: `38.00` e `3.5` exatos (SC-004).
- Alterar a linha e ler de novo: valores novos e `dataHoraAtualizacao` maior (SC-005).

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
