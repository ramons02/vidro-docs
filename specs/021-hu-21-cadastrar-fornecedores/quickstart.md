# Guia rápido de validação: HU-21 Cadastrar fornecedores

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API em `vidro-infra` (`docker compose up -d banco api`) com as migrações aplicadas.
2. Ter um administrador de teste e ao menos dois materiais (HU-06).
3. Subir o app: `npm run dev` em `vidro-app`.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir Materiais, seção Fornecedores, sem cadastros | "Nenhum fornecedor cadastrado." (CA-1) |
| 2 | Tocar em "Novo fornecedor" e salvar vazio | Mensagens de campo, nada gravado (CA-2) |
| 3 | Preencher nome, WhatsApp, Vidro, prazo 5 e salvar | Entra na lista com nome, o que fornece e "5 dias" (CA-1, CA-2) |
| 4 | Repetir o mesmo nome em minúsculas | "Já existe um fornecedor com este nome." |
| 5 | Editar o prazo para 7 e salvar | Lista mostra 7 dias (CA-2) |
| 6 | Editar um material e escolher o fornecedor | Vínculo salvo; reabrir mostra o nome (CA-3) |
| 7 | Remover o fornecedor vinculado | Oferece "Inativar"; nada é removido (CA-4) |
| 8 | Tocar em "Inativar" | Some da lista; material mostra "(inativo)" (CA-4) |
| 9 | Ativar "Mostrar inativos" e "Reativar" | Volta à lista (CA-4) |
| 10 | Remover fornecedor sem vínculo e confirmar | Sai da lista (CA-4) |
| 11 | Desligar a rede e tentar salvar | "Esta ação precisa de conexão." e dados mantidos |
| 12 | Tocar no ícone de WhatsApp | Abre `wa.me` com o número |

## Conferir pela API

```text
curl -i -X DELETE http://localhost:8080/api/fornecedores/1 -H "Authorization: Bearer <token>"
```
Esperado com fornecedor em uso: 409 e `"podeInativar": true`. Sem token: 401.

## Conferir segurança

- Procurar telefone e WhatsApp nos registros da API: não podem aparecer (SC-004).
- Rodar `ControllersProtegidosTest`: `FornecedorController` protegido.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e build antes do pull request.
