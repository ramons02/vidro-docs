# Guia rápido de validação: HU-14 Coletar a assinatura eletrônica na proposta

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco e API (`docker compose up -d banco api` em `vidro-infra`) e o app (`npm run dev` em `vidro-app`).
2. Ter um orçamento fictício já Enviado (HU-13), um Rascunho e um Recusado, e abrir a proposta do Enviado em um celular ou na emulação de toque.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Rolar a proposta até o campo de assinatura | Área de desenho com o texto de aceite acima (CA-1, FR-001, FR-015) |
| 2 | Olhar o botão "Assinar" sem desenhar | Desabilitado (CA-2, FR-002) |
| 3 | Desenhar com o dedo; a página não pode rolar durante o traço | Traço visível; "Assinar" habilitado (FR-013) |
| 4 | Tocar em "Limpar" | Campo apagado e "Assinar" desabilitado (CA-3, FR-003) |
| 5 | Desenhar de novo e tocar em "Assinar" | "Assinado eletronicamente em dd/mm/aaaa HH:mm" e o campo é substituído pela imagem gravada (CA-4, FR-004) |
| 6 | Recarregar a página | Continua assinada, sem campo de desenho (FR-005) |
| 7 | Tocar em "Gerar PDF" e abrir o link público | PDF com a imagem, a data e hora, o nome do cliente e o código de verificação (CA-5, FR-006) |
| 8 | Ver o status do orçamento | Continua Enviado, com o atalho "Marcar como Aprovado" (FR-007) |
| 9 | Abrir o Rascunho | Campo desabilitado com "Envie a proposta para colher a assinatura." (FR-005) |
| 10 | Em outro orçamento Enviado, desenhar, desligar a rede e tocar em "Assinar" | "A assinatura exige conexão." e o desenho continua na tela (FR-009) |
| 11 | Conferir 320, 390 e 820 px e desktop | Sem rolagem horizontal; botões com alvo de 44 px (SC-002, FR-013) |

## Conferir pela API

```text
curl -i -X POST http://localhost:8080/api/orcamentos/ID/assinatura -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"imagemPng\":\"BASE64\"}"
```
Esperado: 201 na primeira vez; 409 "Proposta já assinada." na segunda; 400 com imagem em branco ou que não é PNG.

## Conferir segurança e imutabilidade

- No banco de teste, executar `UPDATE` e `DELETE` em `assinaturas_proposta`: devem falhar com "Assinatura registrada não pode ser alterada nem excluída." (SC-004).
- Conferir que a linha gravada tem IP, aparelho, hash do documento e código (SC-003).
- Procurar imagem, IP e aparelho nos registros da API: não podem aparecer (SC-006).

## Testes automatizados

`mvn test` em `vidro-api` (inclui o gatilho e o texto do PDF assinado); `npm test` e `npm run e2e` em `vidro-app`; `tsc --noEmit` e o build antes do pull request.
