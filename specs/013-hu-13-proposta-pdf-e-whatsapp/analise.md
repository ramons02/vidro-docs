# Análise: HU-13 Gerar a proposta em PDF e enviar por WhatsApp

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/propostas.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os FR, CA e SC definidos na spec e confere a presença de cada identificador em `tasks.md`; recálculo dos valores dos exemplos; leitura cruzada de nomes de tabelas, campos e rotas.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | O exemplo do contrato precisava fechar com as regras da HU-11: itens 866,40 + 1.668,96 = 2.535,36; 15% = 380,304 que vira 380,30; total 2.915,66 | Média | Conferido e igual em contrato, checklist e quickstart |
| 1.2 | Envio em 23/12/2026 com 15 dias de validade: 07/01/2027 (cruza o ano) | Baixa | Incluído como caso de T003 e em D8 |
| 1.3 | "Envio concluído" (CA-4) não tinha definição, pois o link do WhatsApp não confirma a mensagem | Alta | Definido em D1, D4 e FR-004: concluído é PDF gerado e link aberto, tudo numa transação |
| 1.4 | O PDF de Rascunho (CA-2 vale em qualquer status) não tinha regra; um PDF de rascunho poderia ser mandado ao cliente achando que é definitivo | Média | FR-002: aviso "Rascunho: valores sujeitos a alteração" e sem gravar arquivo; testado em T005 |
| 1.5 | Reenvio e duplo toque não tinham tarefa | Média | FR-010, T015 e T029 |
| 1.6 | O script confirmou os 16 FR, 5 CA e 6 SC presentes em `tasks.md` | Informativo | Nenhuma faltando |
| 1.7 | A transação de envio dependia de `OrcamentoService.congelar` da HU-11 | Baixa | Dependência registrada em T021 e em `tasks.md` |

Depois das correções: todo FR, CA e SC aparece em `tasks.md`.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | O token do link público iria parar no log de acesso do proxy | V | T037 (proxy não registra `/api/publico/*`), T024 (API) e SC-006 |
| 2.2 | A rota pública quebra a regra de que todo controlador é protegido | V e arquitetura | Exceção única e explícita: `PUBLICOS` no `ControllersProtegidosTest` (T019, T023, FR-013) |
| 2.3 | PDF com telefone, e-mail e endereço excederia o necessário | V (LGPD) | FR-015 e T004 verificam a ausência |
| 2.4 | Endereço base do link vindo de cabeçalho da requisição permitiria link falso (Host forjado) | V | Contrato: base vem de `arte-vidros.url-publica` |
| 2.5 | Enviar sem conexão poderia mudar o status por engano | II | FR-005, T028 e SC-003 |
| 2.6 | Sem backup, o arquivo do PDF pode sumir | Backup | FR-009 e T018: regenerado dos valores congelados; nenhuma promessa de recuperação |
| 2.7 | Falha no PDF no meio do envio deixaria o orçamento congelado e sem PDF | Integridade | FR-014 e T014 (atomicidade) |
| 2.8 | FK só para `orcamentos` (HU-11); colunas novas em tabela de HU menor | Convenção | Conferido |
| 2.9 | Textos pt-BR, logo e cores oficiais, sem emoji nem referência a ferramentas externas | III | Varredura Python nesta pasta |

Coerência com HUs vizinhas: HU-14 gera nova versão do PDF com assinatura (`propostas_pdf.versao` e `assinada`); HU-15 muda status depois do envio; HU-28 acrescenta o QR Code depois.

## Rodada 3: consolidação

- Mensagens, rotas, nomes de tabelas, campos e exemplos numéricos iguais em todos os documentos.
- Ordem das tarefas: testes, classes puras, migrações, serviço, controladores, app e infra; nenhuma tarefa sem destino.
- Suposições registradas sobre HUs paralelas: `clientes` com `nome`, `telefone` (somente dígitos, 10 ou 11, conforme a spec 005) e `ativo`; a normalização acrescenta o prefixo 55; componente de aviso offline e marca "Aguardando sincronização" da HU-22; `OrcamentoService.congelar` e a coluna `congelado_em` (HU-11).

## Decisões tomadas (recomendação adotada)

1. **Integração com o WhatsApp**: link `wa.me` com mensagem e link público do PDF; API oficial fora do escopo.
2. **Link do PDF**: público, token aleatório de 256 bits, válido até o fim do dia da validade, resposta 404 uniforme, sem log.
3. **Quando vira Enviado**: ao gerar o PDF e abrir o link do WhatsApp, em transação única; pode ser reenviado sem mudar o status.
4. **Biblioteca de PDF**: Apache PDFBox 3 com fontes padrão.
5. **Conteúdo do PDF**: nome do cliente, descrição, itens, instalação e total, sem telefone, e-mail e endereço.
6. **Rascunho**: PDF permitido, com aviso visível e sem gravar arquivo.

## Lacunas em aberto

Nenhuma.
