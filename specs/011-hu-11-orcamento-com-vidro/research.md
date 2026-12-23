# Pesquisa e decisões: HU-11 Montar orçamento com itens de vidro

## D1. Tipo numérico e arredondamento
- **Decisão**: `BigDecimal` na API e `decimal.js` no app. Área do item com 4 casas (HALF_UP), valores monetários com 2 casas (HALF_UP), arredondando em cada item e na instalação; o total é a soma de valores já arredondados, sem novo arredondamento.
- **Por quê**: constituição, Princípio IV; arredondar por item garante que a soma dos itens impressos na proposta fecha com o total.
- **Alternativas**: arredondar só no total (descartada: a soma das linhas impressas poderia diferir um centavo); `double` (proibido).

## D2. Fórmulas
- `area = (largura x altura x quantidade) / 10000` com escala 6 exata e depois 4 casas HALF_UP.
- `valorVidro = area x precoM2` (2 casas HALF_UP).
- `valorItens = soma(valorItem)`; `instalacao = valorItens x percentual / 100` (2 casas HALF_UP); `total = valorItens + instalacao`.
- Vetores de teste (fictícios):

| Largura | Altura | Qtd | Preço m² | Área (4 casas) | Valor |
|---|---|---|---|---|---|
| 120,0 | 190,0 | 1 | 380,00 | 2,2800 | 866,40 |
| 100,0 | 100,0 | 3 | 450,00 | 3,0000 | 1.350,00 |
| 33,3 | 77,7 | 7 | 240,00 | 1,8112 | 434,69 |
| 15,5 | 15,5 | 1 | 380,00 | 0,0240 (de 0,024025) | 9,12 |

  Resumo de exemplo: itens 866,40 + 1.350,00 = 2.216,40; instalação 15% = 332,46; total 2.548,86. Outros: itens 434,69 a 10% = 43,47 (43,469 HALF_UP), total 478,16; itens 10,30 a 15% = 1,545 que vira 1,55 em HALF_UP (e não 1,54 como no arredondamento bancário), total 11,85.

## D3. Fonte da verdade e uso offline
- **Decisão**: o app calcula para mostrar na hora (preço do cache de materiais) e o servidor recalcula ao gravar com os preços vigentes. Um único arquivo de vetores (`vetores-calculo.json`) alimenta os testes da API e do app.
- **Por quê**: a visita técnica não pode depender de rede (Princípio II) e a regra crítica não pode divergir entre as duas pontas (Princípio IV).

## D4. Congelar preços (snapshot)
- **Decisão**: cada item grava `vidro_nome` e `vidro_preco_m2` usados. Rascunho recalcula ao salvar; ao enviar (HU-13) o serviço `OrcamentoService.congelar` grava `congelado_em` e o orçamento passa a ser somente leitura.
- **Por quê**: HU-06 CA-4 e HU-07 CA-4 pedem que orçamento enviado ou aprovado não mude com o preço; congelar no envio é o momento em que o cliente passa a ver o valor.

## D5. Numeração
- **Decisão**: `SEQUENCE orcamento_numero_seq` do PostgreSQL, atribuída na criação no servidor; formato `#` mais número com no mínimo 4 dígitos. Lacunas podem existir se uma transação falhar (aceito).
- **Por quê**: simples e sem corrida entre aparelhos. Rascunho offline não tem número até sincronizar.

## D6. Idempotência da sincronização
- **Decisão**: o app gera `idLocal` (UUID) ao criar o rascunho; coluna única `id_local`. `POST /api/orcamentos` com `idLocal` já existente devolve o orçamento existente (200) em vez de criar outro.
- **Por quê**: uma sincronização repetida por queda de rede não pode duplicar (SC-004).

## D7. Concorrência
- **Decisão**: coluna `versao`; `PUT` exige a versão lida. Divergência: 409. O app avisa e reenvia sobre a versão atual (última alteração vale), como sugerido na HU-22.
- **Por quê**: dois donos, poucos conflitos; solução leve (YAGNI).

## D8. Itens e exclusão lógica
- **Decisão**: item removido do rascunho recebe `ativo = false` (exclusão lógica do projeto); a API ignora itens inativos nos totais.
- **Por quê**: segue a convenção do core; o volume é pequeno.

## D9. Parâmetros de configuração
- `arte-vidros.orcamento.instalacao-padrao-percentual=15` e `arte-vidros.orcamento.validade-padrao-dias=15` em `application.properties`; o valor usado fica gravado no orçamento, então mudar o padrão não altera orçamentos existentes.

## D10. Estrutura do código
- **API**: `business/orcamentos` (Model, DTO, Request, Mapper, Repository, Service, Validation, Controller) e `business/orcamentos/calculo` (classes puras `Arredondamento`, `CalculoVidro`, `CalculoOrcamento`, sem Spring, fáceis de testar).
- **App**: `vidro-app/src/lib/orcamentos/calculo.ts` espelha a API; tela em `src/app/sistema/orcamentos/`; armazenamento local em IndexedDB pelo módulo offline da HU-22.
