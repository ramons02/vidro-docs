# Especificação: HU-24 Apresentar a Arte Vidros no site

**Branch**: `024-hu-24-site-institucional`
**Criada em**: 2026-12-23
**Status**: Rascunho
**Origem**: [HUs/HU-24-site-institucional.md](../../HUs/HU-24-site-institucional.md)
**Módulo / Fase**: Site / MVP

## Cenários de usuário e testes

### Cenário 1: Conhecer a Arte Vidros (Prioridade: P1)

Uma pessoa abre o endereço do site, entende o que a vidraçaria faz e como atende.

**Por que P1**: é a vitrine da Arte Vidros e a porta de entrada para a equipe.

**Teste independente**: abrir `/` sem login, em celular e desktop, e percorrer cabeçalho, banner, serviços, como atendemos e esquadrias.

**Cenários de aceite**:

1. **Dado** o endereço raiz, **quando** uma pessoa abrir o site, **então** vê o cabeçalho com a logo e o nome "Arte Vidros", o menu (Serviços, Como atendemos e Esquadrias) e o botão "Entrar" (CA-1).
2. **Dado** o site, **quando** exibido, **então** mostra o banner com o slogan "Tudo em vidros em um só lugar", a seção de serviços, a seção "Como atendemos" e a seção de esquadrias de alumínio (CA-2).
3. **Dado** um item do menu, **quando** tocado, **então** a página rola até a seção correspondente sem recarregar (CA-1).

### Cenário 2: Entrar na área da equipe (Prioridade: P1)

**Por que P1**: o site é o caminho dos donos até o sistema.

**Teste independente**: tocar em "Entrar" no topo e na área da equipe e conferir a tela de login.

1. **Dado** o botão "Entrar" no topo ou na área da equipe, **quando** tocado, **então** leva à tela de login (`/sistema`, HU-01) (CA-3).
2. **Dado** a tela de login, **quando** o usuário tocar em "Voltar ao site", **então** volta a `/` (HU-01, FR-008).

### Cenário 3: Usar em qualquer tela (Prioridade: P1)

**Por que P1**: a maioria dos clientes abre o site pelo celular.

**Teste independente**: abrir em 320, 390, 820 px e desktop e rolar a página inteira.

1. **Dado** o site, **quando** aberto em 320 px, 390 px, 820 px ou desktop, **então** não há rolagem horizontal e o conteúdo se reorganiza (CA-4).

### Cenário 4: Falar só da Arte Vidros (Prioridade: P1)

**Por que P1**: o sistema é de uso próprio; o site não pode sugerir produto para outras empresas.

**Teste independente**: ler todos os textos do site e rodar o teste de termos proibidos.

1. **Dado** o texto do site, **quando** lido, **então** fala só da Arte Vidros e não sugere que o sistema é um produto para outras empresas (CA-5).

### Cenário 5: Entrar em contato (Prioridade: P2)

**Por que P2**: ajuda a captar clientes, mas depende de os donos informarem os dados.

**Teste independente**: com e sem contatos configurados, abrir o site e conferir botão e seção de contato.

1. **Dado** o WhatsApp configurado, **quando** o site abrir, **então** o botão "Pedir orçamento" aparece no banner e na seção de contato e abre a conversa no WhatsApp com uma mensagem pronta (FR-012).
2. **Dado** os contatos configurados, **quando** o site abrir, **então** a seção "Fale com a gente" mostra telefone, WhatsApp, e-mail, endereço e redes sociais informados, cada um com link adequado (FR-011).
3. **Dado** nenhum contato configurado, **quando** o site abrir, **então** a seção de contato e o botão "Pedir orçamento" não aparecem e nenhum link vazio é exibido (FR-011, FR-012).

### Casos de borda

- Contato configurado com formato inválido (por exemplo WhatsApp com letras): o item é ignorado, não é exibido, e o servidor registra apenas o nome da variável inválida.
- Somente alguns contatos configurados: aparecem só os informados.
- Endereço sem número do WhatsApp: a seção mostra o endereço, mas "Pedir orçamento" não aparece.
- JavaScript desativado: menu e botões continuam funcionando por âncoras e links comuns.
- Preferência por menos movimento: sem rolagem suave animada.
- Rota inexistente: página 404 em português com "Voltar ao site".
- Pessoa já logada abre `/`: vê o site normalmente; o botão "Entrar" leva ao sistema, que a mantém logada.
- Menu em 320 px: a marca e "Entrar" ficam na primeira linha e os três links do menu na segunda, sem estourar a largura.
- Nome de rua ou e-mail longos na seção de contato: quebram linha sem gerar rolagem horizontal.
- Ano do rodapé: calculado na hora, sem texto fixo.
- Imagens que falham ao carregar: o texto e o layout continuam legíveis.

## Requisitos

### Requisitos funcionais

- **FR-001**: O site DEVE ter cabeçalho com a logo oficial, o nome "Arte Vidros", o menu com Serviços, Como atendemos e Esquadrias (âncoras na própria página) e o botão "Entrar" (CA-1).
- **FR-002**: O site DEVE ser servido na rota raiz `/`, pública, sem exigir login nem chamada à API (CA-1).
- **FR-003**: O banner DEVE exibir o slogan "Tudo em vidros em um só lugar" como título principal, com uma frase de apoio sobre box, portas, janelas, sacadas, guarda-corpos e espelhos (CA-2).
- **FR-004**: O site DEVE ter a seção "Nossos serviços" com seis serviços: Box de banheiro, Portas e divisórias, Janelas e esquadrias de alumínio, Sacadas e envidraçamentos, Guarda-corpos, Espelhos e vidro comum (CA-2).
- **FR-005**: O site DEVE ter a seção "Como atendemos" com três passos: Visita e medição, Orçamento claro, Produção e instalação (CA-2).
- **FR-006**: O site DEVE ter a seção "Esquadrias de alumínio sob medida" com texto sobre linhas de alumínio e corte em meia esquadria (45°) e lista de benefícios (CA-2).
- **FR-007**: O botão "Entrar" do cabeçalho e o da área da equipe DEVEM levar a `/sistema` (login, HU-01) (CA-3).
- **FR-008**: O site NÃO DEVE ter rolagem horizontal em 320, 390 e 820 px nem em desktop; as seções DEVEM se reorganizar (CA-4).
- **FR-009**: Os textos do site DEVEM falar só da Arte Vidros e NÃO DEVEM conter termos que sugiram produto para terceiros; um teste automatizado DEVE reprovar termos da lista proibida (CA-5).
- **FR-010**: O site DEVE usar a logo oficial e as cores índigo `#100072` e ciano de vidro `#27B4D8` (constituição, Princípio III).
- **FR-011**: Os contatos (WhatsApp, telefone, e-mail, endereço, Instagram e Facebook) DEVEM ser configuração do ambiente e não texto fixo no código; a seção "Fale com a gente" e o rodapé DEVEM mostrar só os contatos configurados e válidos; valores reais NÃO DEVEM entrar no git (exemplos fictícios apenas).
- **FR-012**: O botão "Pedir orçamento" DEVE existir no banner e na seção de contato somente quando o WhatsApp estiver configurado e válido, abrindo `https://wa.me/55<dígitos>` com a mensagem "Olá, gostaria de pedir um orçamento."
- **FR-013**: Os textos do site DEVEM ficar concentrados em um único arquivo de conteúdo, para revisão pelos donos, sem alterar componentes.
- **FR-014**: A página DEVE ter título "Arte Vidros | Tudo em vidros em um só lugar", descrição, idioma `pt-BR` e metadados de compartilhamento com a logo.
- **FR-015**: O site DEVE atender a acessibilidade básica: marcos semânticos (cabeçalho, principal, rodapé), títulos em ordem, texto alternativo nas imagens informativas, foco visível, contraste AA, link "Ir para o conteúdo" e alvos de toque de ao menos 44 px.
- **FR-016**: O site NÃO DEVE usar cookies, rastreadores nem analytics; links externos DEVEM usar `rel="noopener noreferrer"`.
- **FR-017**: Todos os textos DEVEM estar em português do Brasil, sem emoji; o ano do rodapé DEVE ser calculado.
- **FR-018**: O rodapé DEVE ter a logo, o slogan e "© <ano> Arte Vidros".
- **FR-019**: Em telas estreitas o cabeçalho DEVE ter duas linhas (marca e "Entrar" em cima; menu embaixo) sem estourar a largura (CA-4).
- **FR-020**: O site DEVE usar imagens otimizadas e nenhuma biblioteca de interface extra, para carregar rápido em rede móvel.
- **FR-021**: Rota inexistente DEVE mostrar página 404 em português com "Voltar ao site".

### Entidades principais

- **Conteúdo do site**: textos de serviços, passos, esquadrias, chamada da área da equipe e slogan, em um arquivo único.
- **Contatos do site**: WhatsApp, telefone, e-mail, endereço, Instagram e Facebook, vindos de variáveis de ambiente, todos opcionais.
- Sem tabela, sem API e sem migração nesta HU.

## Critérios de sucesso

- **SC-001**: A página mostra o banner em até 2,5 segundos (LCP) em rede 4G comum.
- **SC-002**: Não há rolagem horizontal em 320, 390 e 820 px nem em desktop (teste automatizado de largura).
- **SC-003**: A verificação automática de acessibilidade não aponta violação crítica ou séria.
- **SC-004**: 100% dos textos passam no teste de termos proibidos (FR-009).
- **SC-005**: Da raiz ao login são necessários no máximo 1 toque no botão "Entrar".
- **SC-006**: Sem contatos configurados, nenhum link vazio, `tel:` ou `wa.me` incompleto existe na página.
- **SC-007**: O site não define nenhum cookie.

## Premissas

- Decisões desta HU (ver `analise.md`, Decisões tomadas): contatos por variáveis de ambiente lidas no servidor, "Pedir orçamento" só com WhatsApp válido, textos do protótipo adotados como texto inicial em arquivo único, sem formulário nem analytics.
- Os dados de contato reais ainda não existem; o repositório traz apenas valores fictícios claramente de exemplo no `.env.exemplo` (por exemplo `(31) 90000-0000`, `contato@exemplo.com.br`, `Rua Exemplo, 123`). Os donos informam os reais no ambiente de produção.
- Os textos de serviços e atendimento vêm do protótipo (`vidro-docs/prototipo/app/page.tsx`) e são um rascunho; a revisão pelos donos é feita editando só `conteudo.ts`, sem nova especificação.
- A logo oficial está em `vidro-docs/prototipo/public` (`logo.png` e `logo-completa-branca.png`) e é copiada para `vidro-app/public`.
- O login é a rota `/sistema` (HU-01); "Voltar ao site" da HU-01 leva a `/`.
- O site é público e não é requisito de uso offline (HU-22).
- Não há backup: o conteúdo está no git e os contatos no `.env` do servidor (constituição).

## Fora do escopo

- Blog, galeria de obras e formulário de contato (podem virar HUs próprias).
- Multiempresa e páginas para outras empresas.
- Analytics, cookies e anúncios.
- Edição do conteúdo por tela administrativa.
