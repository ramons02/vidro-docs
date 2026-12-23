# Pesquisa e decisões: HU-02 Trocar a senha no primeiro acesso

## D1. Quem autoriza a troca
- **Decisão**: a rota `POST /api/auth/trocar-senha` aceita somente o token de acesso com escopo `TROCA_SENHA` (emitido pelo login da HU-01 quando `senha_provisoria = true`). Esse token recebe a autoridade `ROLE_TROCA_SENHA` e NÃO recebe `ROLE_ADMIN`; a rota usa `@PreAuthorize("hasRole('TROCA_SENHA')")` no método.
- **Por quê**: cumpre FR-009 sem dar acesso ao resto do sistema com uma senha conhecida por outra pessoa; a ausência de `ROLE_ADMIN` faz o `@PreAuthorize("hasRole('ADMIN')")` de todos os controladores negar a sessão restrita.
- **Alternativas**: exigir a senha atual no corpo (descartada: a pessoa acabou de digitá-la no login e o token já prova isso); rota pública com e-mail e provisória (descartada: reabriria a superfície de ataque do login).

## D2. Comparação "diferente da provisória"
- **Decisão**: a API compara a nova senha com o hash atual (`senha_hash`, que ainda é o da provisória) usando o mesmo `PasswordEncoder` (Argon2id). O app compara com a senha digitada no login, guardada só em memória enquanto a tela de troca estiver aberta.
- **Por quê**: a senha provisória nunca é guardada em claro; o hash é a única referência confiável.

## D3. Validade da provisória
- **Decisão**: 7 dias, coluna `senha_provisoria_expira_em` (migração `V2_1`). `NULL` com `senha_provisoria = true` significa sem vencimento e só existe em carga legada; o script de carga e a HU-04 sempre gravam a data.
- **Por quê**: uma provisória que nunca vence é uma senha conhecida por terceiros sem prazo; 7 dias cobre fim de semana e viagem sem sobrecarregar. Item "A confirmar" da HU resolvido como decisão recomendada.
- **Efeito na HU-01**: o login verifica o vencimento depois de conferir a senha (mesma regra de não revelar contas da D6 da HU-01).

## D4. Sessão após a troca
- **Decisão**: a troca devolve um `LoginDTO` completo (token de acesso normal e cookie de renovação novo) e revoga todas as demais sessões da conta, inclusive a restrita usada para trocar.
- **Por quê**: evita um segundo login logo após a troca e garante que sessões antigas, abertas com a provisória, não sobrevivam.

## D5. Regras da senha em um só lugar
- **Decisão**: classe `SenhaPolitica` em `business/usuarios` (API) e `politicaSenha.ts` em `lib/auth` (app), usadas por HU-02, HU-03 e HU-04. Mínimo de 8, máximo de 128, ao menos 1 letra e 1 número.
- **Por quê**: a constituição fixa a regra (Princípio V); duplicar a regra em cada HU geraria divergência.
- **Letra**: qualquer letra Unicode (inclui acentuadas); **número**: apenas os dígitos de 0 a 9, para evitar dígitos de outros alfabetos que confundem a digitação.

## D6. Uso offline
- **Decisão**: a troca exige conexão (constituição, Princípio II: login e gestão de acesso exigem rede). Sem rede, o app avisa e preserva os campos; nada da troca é enfileirado.
- **Por quê**: gravar senha em fila local obrigaria guardar a senha no aparelho.

## D7. Estrutura do código
- **API**: estende `business/auth` e `business/usuarios` (HU-01); `TrocarSenhaRequest` e `SenhaPolitica` novos; migração `V2_1__senha_provisoria_validade.sql`.
- **App**: rota `app/sistema/trocar-senha`, componente `TrocarSenha.tsx` (porte do protótipo), `RegrasSenha.tsx` reutilizável pela HU-03, guarda de rota na `layout.tsx` da HU-01.
