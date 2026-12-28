# Validação rápida: HU-35

1. API: `mvn -q -B test` (0 falhas). Testes principais: `AvisoPrivacidadePdfTest`, `PropostaPdfGeradorTest`, `DadosVidracariaTest`.
2. App: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.
3. No sistema, abrir Mais, Dados da vidraçaria: preencher "Contato de privacidade" e salvar.
4. Gerar a proposta em PDF e conferir, no fim, o bloco "PRIVACIDADE (LGPD)" com controlador, finalidade, guarda, contato e o endereço do aviso.
5. Limpar o contato, salvar e gerar de novo: o bloco usa o telefone e o e-mail da vidraçaria.
6. Abrir `<endereço do app>/privacidade` numa janela anônima: a página abre sem login.

## Implantação

- Conferir que `ARTE_VIDROS_URL_PUBLICA` é o endereço público do app (sem barra final importa pouco: é removida).
- A migração V35_1 roda sozinha na subida da API (coluna nula, sem perda de dados).
- Preencher o "Contato de privacidade" na tela da vidraçaria.
- Mandar o texto do bloco e o de `/privacidade` ao contador ou advogado antes de divulgar; confirmar o prazo de guarda.
