# Análise: HU-03 Recuperar a senha

Três rodadas de análise entre `spec.md`, `plan.md`, `data-model.md`, `contracts/recuperacao-senha.md`, `research.md`, `quickstart.md` e `tasks.md`, feitas em 2026-12-23.

## Rodada 1: coerência entre spec, plano, modelo e tarefas

Método: script Python que extrai todos os identificadores FR, CA e SC de `spec.md` e confere a presença de cada um em `tasks.md`, mais leitura cruzada de nomes de tabelas, rotas e mensagens.

| # | Achado | Gravidade | Correção |
|---|---|---|---|
| 1.1 | Script: os 13 FR, 6 CA e 5 SC aparecem em `tasks.md` (nenhum faltando) | Informativo | Nenhuma |
| 1.2 | O plano citava T012 (teste) como responsável pelo texto sóbrio do e-mail; o responsável é T015 (`EmailService`) | Média | Plano corrigido |
| 1.3 | A D7 da pesquisa se contradizia (dizia "NÃO DEVE" e depois "não exigir") sobre senha igual à atual | Média | D7 reescrita: não se exige senha diferente da atual (YAGNI) |
| 1.4 | O contrato dizia "Sucesso: `senhas` atualizadas", texto sem sentido | Baixa | Reescrito como "Efeitos do sucesso" |
| 1.5 | O contrato falava em 429, mas o limite responde 200 igual; ficou ambíguo | Baixa | Contrato esclarece que 429 não é usado |
| 1.6 | Rate limit por origem (IP) não estava atribuído a ninguém | Baixa | Registrado como responsabilidade do proxy da `vidro-infra`, fora desta HU (plano, riscos) |

Depois das correções: todos os FR, CA e SC têm ao menos uma tarefa e cada tarefa tem arquivo de destino.

## Rodada 2: constituição, offline e convenções de arquitetura

| # | Achado | Princípio | Correção |
|---|---|---|---|
| 2.1 | Enviar o e-mail de forma assíncrona não bastava: a escrita no banco só para conta ativa ainda diferenciava o tempo de resposta | V | FR-010, D3, T016 e o contrato passam a exigir consulta, gravação e envio assíncronos, depois da resposta; T011 mede o tempo |
| 2.2 | A convenção exige `@PreAuthorize("hasRole('ADMIN')")` em todo controlador; o novo controlador é público | Arquitetura | Exceção explícita e testada: `PUBLICOS = {AuthController, RecuperacaoSenhaController}` (T013, FR-012) |
| 2.3 | O token na URL pode vazar por histórico, `Referer` e log de proxy | V | Página com `Referrer-Policy: no-referrer`, remoção do token da barra de endereço, token só em POST, `Cache-Control: no-store` (T028, FR-012) |
| 2.4 | O link de e-mail leva a uma redefinição sem sessão; abrir sessão direto seria equivalente a um login por e-mail | V | D6: não abre sessão; leva ao login (FR-007) |
| 2.5 | Conta bloqueada por tentativas (HU-01) precisaria esperar o bloqueio mesmo após recuperar a senha | Coerência com HU-01 | A redefinição zera `tentativas_falhas` e `bloqueado_ate` (FR-007, T009) |
| 2.6 | Sessões abertas antes continuariam válidas após a troca | V | Todas as sessões são revogadas (FR-007, SC-005, T009) |
| 2.7 | A recuperação exige conexão e não pode guardar nada no aparelho | II | FR-011 e T029: sem fila, sem cache de `/api/auth` |
| 2.8 | Nome, e-mail e link em log violariam LGPD e Princípio V | V | FR-008, T011 e T018 (falha de envio sem e-mail nem link) |
| 2.9 | Princípio IV: sem cálculo, mas há regras de tempo e contagem | IV | Testes antes da implementação (T007, T008) |
| 2.10 | Emoji e assinaturas automáticas no texto do e-mail e nos documentos | III e Fluxo | Verificado por varredura; T012 testa o e-mail |

Conformidade: sem violação de princípio; a tabela de complexidade do plano não se aplica.

## Rodada 3: consolidação

- Nomes iguais em todos os documentos: `recuperacoes_senha`, `V3_1__criar_recuperacoes_senha.sql`, `RecuperacaoSenhaController`, rotas `recuperar-senha`, `redefinir-senha/validar` e `redefinir-senha`, mensagens, valores 30 minutos, 3 pedidos por hora, 256 bits.
- A única chave estrangeira aponta para `usuarios` (HU-01), de número menor.
- Reaproveitamento coerente com a HU-02: `SenhaPolitica`, `RegrasSenha.tsx` e `politicaSenha.ts`.
- Ordem das tarefas revista: migração, dependências e infra, testes, implementação da API, testes do app, implementação do app, acabamento.
- Sem tarefa sem arquivo de destino e sem requisito sem tarefa.

## Decisões tomadas (recomendação adotada)

1. **E-mail ou redefinição pelo administrador** (item "A confirmar"): o sistema envia e-mail por SMTP configurado na implantação; a redefinição pelo outro administrador (HU-04) fica como caminho alternativo (FR-004).
2. **Validade do link** (item "A confirmar"): 30 minutos, uso único, pedido novo invalida os anteriores (FR-004, FR-005).
3. **Limite de pedidos**: 3 por e-mail por hora, com resposta igual para os excedentes (FR-009).
4. **Efeito da redefinição**: revoga todas as sessões, zera bloqueio e provisória e leva ao login, sem abrir sessão (FR-007).
5. **Uso offline**: exige conexão e nada é enfileirado (FR-011).

## Suposições sobre HUs vizinhas

- HU-01: o `AuthController` continua em `PUBLICOS`; o login lê `tentativas_falhas` e `bloqueado_ate` como definidos no `data-model.md` dela.
- HU-02: `SenhaPolitica`, `RegrasSenha.tsx` e `politicaSenha.ts` existem; a validade da provisória e a coluna `senha_provisoria_expira_em` são zeradas aqui.
- HU-04: oferece a redefinição pelo outro administrador, usada quando não há SMTP.
- Infra: o proxy HTTPS limita pedidos por origem; a `vidro-infra` define o servidor SMTP real e o domínio de `APP_URL_PUBLICA`.

## Lacunas em aberto

Nenhuma. As credenciais do servidor SMTP e o domínio público são configuração da implantação, fora do git.
