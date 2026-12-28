# Guia rápido de validação: HU-32

## Guarda da chave (antes de tudo)

1. Gerar a chave com fonte aleatória (48 bytes em base64). Não digitar nem inventar frase.
2. Guardar em dois lugares independentes: gerenciador de senhas e cópia impressa em local físico seguro, com pessoas diferentes. Nunca no git, em chat, e-mail ou imagem.
3. Definir `ARTE_VIDROS_CHAVE_DADOS` no ambiente de produção (`gravar-env.sh`) e subir a API.
4. Conferir `GET /api/privacidade/situacao`: anotar o `idChave` junto à guarda.
5. **Ensaio de guarda** (a cada 3 meses e a cada troca): num ambiente de teste com dados sintéticos, subir a API com a chave tirada de cada cofre e conferir que o `idChave` é o mesmo da produção e que o canário abre. Sem backup, a perda da chave apaga os dados protegidos; este ensaio é a única conferência.

## Ensaio da migração (ambiente de teste, carga sintética)

1. Gerar 10.000 clientes e carga proporcional com sentinelas em todos os campos do inventário.
2. Banco novo com a versão final (a `V34_6` roda pelo Flyway), fluxos completos pela API e varredura do dump e da pasta de arquivos: nenhuma sentinela em claro. Só para banco legado: `preencher`, `verificar` (zero divergência) com a versão anterior e depois a versão final.
3. Interromper `preencher` no meio, rodar de novo: retoma sem duplicar.
4. Tentar `UPDATE` e `DELETE` em `assinaturas_proposta` fora das colunas cifradas: barrados.

## Ensaio da troca de chave (ambiente de teste)

1. Guardar a chave nova nos dois lugares. 2. Nova em `ARTE_VIDROS_CHAVE_DADOS`, antiga em `ARTE_VIDROS_CHAVE_DADOS_ANTERIOR`, reiniciar. 3. Entrar com e-mail e buscar cliente por telefone: funcionam. 4. Rodar `regravar`, depois conferir em `situacao` que `valoresPorChave` só tem o id novo. 5. Retirar a chave antiga e reiniciar. 6. Repetir o ensaio de guarda com a chave nova.

## Funcional

1. Lista de clientes: telefone e e-mail mascarados, sem documento. Detalhe: documento mascarado; "Mostrar" revela por chamada própria.
2. Buscar por nome parcial, telefone inteiro, e-mail inteiro e documento: acha. Conferir no proxy que a URL não tem o termo.
3. Registrar um pedido de acesso, gerar o relatório. Pedido de eliminação de cliente sem vínculos: some. Com orçamento aprovado: anonimizado, "retido até" mostrado.
4. Sem rede, abrir clientes e criar rascunho; sair com pendência: o app avisa a quantidade. Sincronizar e sair: IndexedDB, caches e `localStorage` sem dados.
5. Provocar erro de e-mail duplicado e de formato: a mensagem não repete o valor. Conferir logs da API, do proxy e do PostgreSQL.
6. Repetir as telas em 320, 390 e 820 px.

## Texto-modelo do aviso de privacidade (proposta e contrato)

Revisado pela [HU-35](../035-hu-35-aviso-de-privacidade/spec.md): o PDF passa a trazer um bloco de 3 a 4 linhas e a página `/privacidade` traz o texto completo. O modelo abaixo fica como histórico.

"Usamos seus dados (nome, contato, endereço e documento) para elaborar o orçamento, executar o serviço e cumprir obrigações fiscais. Você pode pedir acesso, correção ou eliminação dos seus dados pelo contato da vidraçaria, e responderemos em até 15 dias."

Automatizados: `mvn test`; `npm test`, `npm run typecheck`, `npm run build`, `npm run test:e2e`; `scripts/verificar.sh` na infra.
