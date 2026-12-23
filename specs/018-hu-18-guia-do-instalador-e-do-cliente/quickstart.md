# Guia rápido de validação: HU-18 Usar o guia do instalador e do cliente

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco, API e app como na HU-01.
2. Carga de teste: um orçamento Aprovado com esquadria (janela 4 folhas) e outro Aprovado só com vidro; um orçamento Enviado.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir o orçamento Aprovado com esquadria e tocar em "Guia instalador/cliente" | Duas listas: instalador (7 etapas) e cliente (5 conferências) (CA-1, CA-3, CA-4) |
| 2 | Marcar três etapas do instalador | Ficam riscadas; contador "3 de 7 concluídos" (CA-2) |
| 3 | Recarregar a página | As três marcas continuam (FR-012, SC-002) |
| 4 | Desmarcar uma etapa | Volta a pendente; contador "2 de 7 concluídos" (FR-003) |
| 5 | Com etapas pendentes, olhar a assinatura | "Assinar" desabilitado e aviso "Conclua todas as etapas antes de assinar." (FR-006) |
| 6 | Concluir as 12 etapas e desenhar na área de assinatura | "Assinar" habilitado; "Limpar" apaga o desenho e desabilita de novo (FR-006) |
| 7 | Tocar em "Assinar" e confirmar | "Entregue em dd/mm/aaaa HH:mm" (CA-5) |
| 8 | Reabrir a aba | Listas somente leitura; sem nova assinatura (FR-007) |
| 9 | Abrir o orçamento só com vidro | Lista do instalador com 4 etapas (FR-004) |
| 10 | Abrir o orçamento Enviado | Aba não oferecida; API responde 422 (FR-001) |
| 11 | Desligar a rede e marcar uma etapa | Marca volta ao estado anterior com "Sem conexão. Conecte-se para marcar etapas." (FR-009) |
| 12 | Abrir a tela Financeiro (HU-19) da obra entregue | Obra aparece como "Concluída" e aceita lançamentos (FR-008) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/guia-obra/144/entrega -H "Authorization: Bearer <token de teste>" -H "Content-Type: application/json" -d "{\"assinaturaPng\":\"AAAA\"}"
```
Esperado: 400 "Assinatura inválida." Com PNG válido e etapa pendente: 422; com tudo concluído: 201; repetir: 409 (SC-004).

## Conferir segurança

- Procurar a imagem da assinatura e dados do cliente nos registros da API: não podem aparecer (SC-005).
- Rodar `ControllersProtegidosTest`.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; a checagem de tipos (`tsc` sem emissão de arquivos) e o build antes do pull request.
