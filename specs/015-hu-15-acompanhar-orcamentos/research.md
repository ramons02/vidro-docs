# Pesquisa e decisões: HU-15 Acompanhar os orçamentos

## D1. Aprovado pode ser reaberto?
- **Decisão**: não. Aprovado e Recusado são finais; para refazer, cria-se um novo orçamento.
- **Por quê**: a HU sugere isso; um orçamento aprovado e possivelmente assinado já gerou projeto, plano de corte e financeiro, e reabri-lo deixaria esses documentos inconsistentes. Reabrir seria complexidade sem necessidade (YAGNI).

## D2. Máquina de estados
| De | Para | Quem |
|---|---|---|
| Rascunho | Enviado | HU-13 (envio) |
| Enviado | Aprovado | HU-15 |
| Enviado | Recusado | HU-15 (bloqueado se assinado, HU-14) |
Qualquer outra transição responde 409. Repetir a mesma decisão é idempotente.

## D3. Registro da decisão
- Colunas `decidido_em` e `decidido_por` em `orcamentos`; uma restrição garante que só Aprovado e Recusado têm decisão. Sem tabela de histórico, porque há uma única transição possível por orçamento.
- **Por quê**: a HU pede "registrado com a data"; o usuário ajuda com dois donos e custa uma coluna.

## D4. Confirmação antes de decidir
- Caixa de diálogo "Marcar o orçamento #0148 como Aprovado?" com Confirmar e Cancelar.
- **Por quê**: a decisão é definitiva e o toque no celular pode ser acidental.

## D5. Busca
- Cliente: coluna `clientes.nome_busca` (minúsculas e sem acento, HU-05) com `LIKE '%termo%'`, em que o termo é normalizado pela mesma função `normalizarBusca` (`java.text.Normalizer`) e tem `%` e `_` escapados. Número: remove `#` e espaços; se restarem só dígitos, compara o número inteiro com `numero`. Nenhuma extensão do PostgreSQL é necessária.
- App offline: mesma normalização com `normalize("NFD")` e remoção de marcas combinantes.
- **Por quê**: o volume é pequeno e dispensa índice de texto (YAGNI).
- **Alternativa descartada**: buscar também na descrição (a HU pede cliente ou número).

## D6. Paginação e ordem
- Ordem por `numero` decrescente; páginas de 20 (máximo 100) e botão "Carregar mais". Total devolvido para a tela.
- **Por quê**: poucos orçamentos por mês; paginação simples evita carregar tudo sem precisar de rolagem infinita.

## D7. Uso offline da lista
- O app guarda a última lista carregada e os rascunhos locais (HU-11, HU-22). Filtro e busca offline rodam localmente sobre esses dados; Aprovar e Recusar exigem conexão (decisão de status é do servidor e precisa de data e hora confiáveis).
- **Por quê**: constituição, Princípio II (consulta offline); mudar status é uma ação comercial que deve ser registrada de forma consistente.

## D8. Rotas herdadas do controlador genérico
- **Decisão**: o `OrcamentoController` sobrescreve ou bloqueia as rotas herdadas que inativam (`toggle-status`), excluem ou listam sem filtro, retornando 404 ou 405, para que ninguém contorne a máquina de estados por elas.
- **Por quê**: o `PerfilHerdadoConfig` só garante o perfil nas rotas herdadas; não impede o uso de `toggle-status`, que tiraria um orçamento da lista sem registrar decisão.

## D9. Relatório do orçamento aprovado
- Rota `/sistema/orcamentos/[ref]/relatorio` com quatro abas. A aba Proposta reutiliza a folha, o PDF, o WhatsApp e a assinatura (HU-13 e HU-14). As abas de têmpera, plano de corte e guia são registradas pelas HUs 16, 17 e 18 por um registro de abas (`abasRelatorio`); enquanto não existirem, mostram "Disponível em breve.".

## D10. Estrutura do código
- **API**: `business/orcamentos` (acrescenta `OrcamentoListagemRepository`, `OrcamentoResumoDTO`, `DecisaoService`, endpoints de lista e decisão).
- **App**: `src/app/sistema/orcamentos/page.tsx`, `components/orcamento/ListaOrcamentos.tsx`, `StatusPill.tsx`, `lib/orcamentos/busca.ts`, `lib/orcamentos/relatorio/abas.ts`.
