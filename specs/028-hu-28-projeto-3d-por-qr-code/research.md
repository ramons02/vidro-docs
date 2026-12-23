# Pesquisa e decisões: HU-28 Mostrar o projeto em 3D por QR Code

## D1. Formato da visualização
- **Decisão**: página pública que monta o modelo 3D no navegador do cliente a partir das medidas do orçamento (caixas proporcionais para marco, divisões e vidro). Somente leitura. Não há arquivo 3D, renderização no servidor nem imagem do ambiente.
- **Por quê**: é o formato mais simples e seguro: nada de arquivos a guardar (sem backup), o modelo sempre acompanha o orçamento, e o servidor só entrega medidas. A foto do ambiente está fora do escopo da HU.
- **Quem gera**: o app, no aparelho do cliente, com a biblioteca `three`; o servidor gera apenas o token e a imagem do QR Code.
- **Alternativas**: modelo glTF pré-gerado (descartada: exige gerador e armazenamento); imagem renderizada no servidor (descartada: perde o girar e aproximar).

## D2. Link e token
- **Decisão**: tabela `projeto_3d_links` com `token` único de 32 bytes de `SecureRandom`, em Base64 seguro para URL sem preenchimento (43 caracteres). Um link vigente por orçamento (índice único parcial). Desativar = `ativo = false` com `revogado_em`; gerar novo cria outro token.
- **Por quê**: 256 bits tornam inviável adivinhar; o token não deriva de nenhum dado do orçamento. Guardar o token em texto (e não só o hash) é necessário para reimprimir o QR Code a cada PDF; o risco é baixo, pois o conteúdo é só medidas e o link pode ser desativado.
- **Sem expiração automática**: o QR Code vai em PDF que o cliente guarda; expirar quebraria o PDF sem aviso. O controle é a desativação pelo administrador.

## D3. Rota pública e segurança
- **Decisão**: `GET /api/publico/projeto-3d/{token}` sem autenticação, liberada no `SecurityConfig` somente para esse caminho e método. A classe do controlador não usa `@PreAuthorize` (única exceção, como o `AuthController` da HU-01) e entra em `PUBLICOS` no `ControllersProtegidosTest`. Respostas com `Cache-Control: no-store`, `X-Robots-Tag: noindex`, `Referrer-Policy: no-referrer`, sem cookies.
- **Por quê**: o cliente não tem conta (constituição V: sem cadastro aberto) e a página precisa abrir pela câmera. O erro único 404 evita revelar quais tokens existiram.
- **Sem limite de requisições na API**: com 256 bits a varredura é inviável; limitar por IP fica a cargo do proxy se um dia for preciso (YAGNI). Risco registrado em `analise.md`.

## D4. Dados expostos
- **Decisão**: só o necessário ao desenho (FR-005). O DTO público não tem campo de cliente, valor, número do orçamento nem observação, o que é garantido por teste de conteúdo (SC-003).
- **Por quê**: LGPD (coletar e expor só o necessário); um link vazado não pode expor dados pessoais.

## D5. Geração do modelo no app
- **Decisão**: função pura `montarModelo(item)` em `lib/projeto3d/modelo.ts` devolve uma lista de caixas (tipo perfil ou vidro, tamanho e posição em cm). O componente converte para metros e desenha com `three`. Espessura de perfil de 5 cm e de vidro de 1 cm, fixas e ilustrativas; divisões entre folhas de 2 cm.
- **Por quê**: a geometria sai testável sem navegador (SC-007), e o desenho não finge ser projeto técnico. O mapeamento de cor do perfil (Branco, Preto, Bronze, Natural fosco) e do vidro (incolor, fumê) usa uma tabela simples; cor desconhecida usa cinza-alumínio.
- **Controle da câmera**: `OrbitControls` com deslocamento lateral desativado, limites de distância proporcionais ao maior lado do modelo e rotação vertical limitada. A câmera é enquadrada pelo maior lado (FR-008).
- **Desempenho**: carga da biblioteca por importação dinâmica só na rota `/3d`, resolução limitada a 2x e liberação da cena ao sair (SC-001).

## D6. QR Code
- **Decisão**: o servidor gera o PNG com a biblioteca `com.google.zxing:core` (e `javase` para o PNG), correção de erro nível M, tamanho de 480 px por padrão. O mesmo serviço alimenta a tela (imagem baixada com o token de acesso) e o PDF da proposta, para os dois nunca divergirem.
- **Por quê**: uma só fonte do QR Code; o app não precisa de biblioteca de QR Code.
- No teste, o PNG é decodificado com ZXing e comparado ao endereço esperado (SC-005).

## D7. Integração com a proposta (HU-13)
- **Decisão**: o gerador de PDF da proposta chama `Projeto3dService.qrCodePng(orcamentoId)` e insere a imagem com a chamada "Veja em 3D" perto do rodapé; falha na geração não impede o PDF (FR-012).
- **Por quê**: o QR Code só precisa existir no documento; não deve bloquear o envio da proposta.

## D8. Uso offline
- **Decisão**: exige conexão nos dois lados. O service worker não guarda `/3d/*` nem `/api/publico/*`. Sem rede, a proposta mostra "QR Code disponível com conexão".
- **Por quê**: a HU diz que a visualização exige conexão; a constituição só exige offline para a visita técnica.

## D9. Infra
- **Decisão**: `APP_URL_PUBLICA` em `vidro-infra/.env.exemplo` (sem valor real); o proxy (Caddy) não registra o caminho de `/3d/*` e de `/api/publico/projeto-3d/*`, para o token não ficar em arquivo de log.
- **Por quê**: token em URL pode vazar por log de acesso; é a principal fraqueza de links secretos.

## D10. Estrutura do código
- **API**: módulo `business/projeto3d` com `Projeto3dLinkModel` estendendo `BaseModel`, serviço, `QrCodeService`, `Projeto3dController` (administrador) e `Projeto3dPublicoController` (público), Flyway `V28_1`, SQL por `JdbcTemplate`.
- **App**: rota pública `/3d/[token]` fora de `/sistema`, componentes `Visualizador3D`, `Qr3d` (na proposta) e a lib `lib/projeto3d`.
