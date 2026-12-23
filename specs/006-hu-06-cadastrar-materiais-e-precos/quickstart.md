# Guia rápido de validação: HU-06 Cadastrar materiais e preços

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir o banco e a API: `docker compose up -d banco api` em `vidro-infra` (variáveis em `.env` local, fora do git).
2. Em ambiente de desenvolvimento, executar `vidro-infra/scripts/exemplo-materiais.sql` (tipos de vidro do protótipo com preços fictícios).
3. Criar um administrador ativo e subir o app: `npm run dev` em `vidro-app` (proxy de `/api` para a API). Entrar ao menos uma vez para formar a base local.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Materiais | Lista com nome, unidade e preço em R$, e campo de busca (CA-1) |
| 2 | Buscar `laminado` e `espelho` | Só os que combinam; busca sem acento e sem caixa (CA-1) |
| 3 | Tocar em "+ Novo material" e salvar `Silicone neutro`, Acessório, un, `22,50` | Material salvo e visível na lista como R$ 22,50 (CA-2) |
| 4 | Cadastrar preço `1.234,56` | Salvo e exibido como R$ 1.234,56 (CA-6) |
| 5 | Cadastrar preço `12,345` ou `12.5` | "Informe o preço com vírgula e até 2 casas decimais." e nada é salvo (CA-6) |
| 6 | Cadastrar preço `0` ou `1000000` | "O preço deve ser de R$ 0,01 até R$ 999.999,99." |
| 7 | Cadastrar vidro com unidade un | "Vidro usa unidade m²; as demais categorias usam un, kit ou barra." |
| 8 | Cadastrar nome repetido, com outra caixa e sem acento | "Já existe um material com esse nome, talvez inativo." |
| 9 | Editar o preço de um vidro | Novo valor na lista; novos orçamentos usam o novo preço (CA-3) |
| 10 | Conferir um orçamento já enviado que usa esse vidro (HU-11 e HU-13) | O valor do orçamento não mudou (CA-4, SC-004) |
| 11 | Remover um material em uso | Recusado com a oferta de "Inativar" (CA-5) |
| 12 | Remover um material sem uso | Removido definitivamente (FR-008) |
| 13 | Inativar e ligar "Mostrar inativos" | Some da lista padrão e da escolha de material; "Reativar" o devolve (FR-009) |
| 14 | Em material em uso, trocar a unidade | "Material em uso: só o nome e o preço podem ser alterados." (FR-011) |
| 15 | Desligar a rede, abrir Materiais e buscar | Lista, busca e preços funcionam com a base local; botões de alteração avisam "Sem conexão. Conecte-se para alterar materiais." (FR-013) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/materiais -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d "{\"nome\":\"Teste\",\"categoria\":\"FERRAGEM\",\"unidade\":\"UN\",\"preco\":\"12.345\"}"
```
Esperado: 400 "Informe o preço com vírgula e até 2 casas decimais.". Com `"preco":"12.30"`: 201 e `"preco": "12.30"` na resposta.

## Conferir segurança e arquitetura

- Chamar `/api/materiais` sem token: 401; com token de troca de senha: 403.
- Conferir `Cache-Control: no-store` e que nomes e preços não aparecem nos registros da API.
- Rodar o teste de arquitetura: `business.materiais` não depende de `business.orcamentos`.
- Rodar `ControllersProtegidosTest`: `MaterialController` protegido.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build, antes do pull request.
