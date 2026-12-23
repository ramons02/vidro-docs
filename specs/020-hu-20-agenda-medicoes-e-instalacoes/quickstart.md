# Guia rápido de validação: HU-20 Agendar medições e instalações

Serve para conferir a HU depois de implementada.

## Preparar

1. Subir banco, API e app como na HU-01.
2. Carga de teste (dados fictícios): clientes Maria Fernandes, Construtora Alfa e Ana Paula Lima (esta com endereço "Rua das Acácias, 120, Belo Horizonte"); orçamento Aprovado #0144 de Ana Paula Lima e orçamento Rascunho #0146 de João Batista.
3. Fixar a data de teste em 23/12/2026, se o ambiente permitir relógio fixo.

## Conferir pela interface (320, 390 e 820 px)

| # | Passo | Resultado esperado |
|---|---|---|
| 1 | Abrir a Agenda sem compromissos | "Nenhum compromisso marcado." e botão "+ Novo compromisso" |
| 2 | Novo compromisso: Medição, Ana Paula Lima, amanhã 14:00 | Endereço preenchido do cadastro; salva e aparece como "Amanhã" (CA-2, FR-002) |
| 3 | Criar Instalação para Construtora Alfa hoje 08:30 e Medição para Maria Fernandes na sexta 10:00 | Lista ordenada: hoje 08:30, amanhã 14:00, sexta 10:00, com tipo, cliente e endereço (CA-1) |
| 4 | Criar outro compromisso amanhã 14:00 | Salva e mostra "Já existe compromisso neste horário." (FR-006) |
| 5 | Tentar salvar sem endereço, e com data de ontem | Mensagens do campo e da data; nada salvo (FR-003) |
| 6 | Ligar a Medição de Ana Paula ao orçamento #0144 e tentar ligar à de João Batista | Primeiro salva; segundo recusado "O orçamento não é deste cliente." (FR-003) |
| 7 | Tentar uma Instalação ligada ao orçamento Rascunho | Recusada "Instalação só pode ser ligada a orçamento Aprovado." (FR-003) |
| 8 | Editar a hora de um compromisso | Lista atualizada e reordenada (CA-3, FR-004) |
| 9 | Cancelar um compromisso e confirmar | Sai da lista; ligar "Mostrar cancelados" mostra riscado; tentar editar é recusado (FR-005) |
| 10 | Abrir a tela Início | Próximos compromissos (hoje 08:30 se ainda futuro, amanhã 14:00) (CA-4, FR-008) |
| 11 | Abrir o orçamento #0144 | Vê a Medição com data e hora (CA-5, FR-009) |
| 12 | Desativar o cliente de um compromisso | Compromisso continua visível (FR-013) |
| 13 | Desligar a rede e tentar salvar | "Sem conexão. Conecte-se para usar a agenda."; digitado mantido (FR-010) |

## Conferir pela API

```text
curl -i "http://localhost:8080/api/agendamentos/proximos?limite=3" -H "Authorization: Bearer <token de teste>"
```
Esperado: 200 com até 3 compromissos agendados, ordenados por data e hora. Sem token: 401.

## Conferir segurança

- Procurar nome de cliente e endereço nos registros da API: não podem aparecer (SC-005).
- Rodar `ControllersProtegidosTest`.

## Testes automatizados

`mvn test` em `vidro-api`; `npm test` e `npm run e2e` em `vidro-app`; a checagem de tipos (`tsc` sem emissão de arquivos) e o build antes do pull request.
