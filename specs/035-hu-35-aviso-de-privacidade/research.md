# Pesquisa: HU-35

Conferido no código da `dev` (`vidro-api` e `vidro-app`) em 2026-12-28.

## D1: Quais PDFs levam o bloco

| PDF | Entregue ao cliente? | Decisão |
|---|---|---|
| Proposta (`PropostaPdfGerador`) | Sim | Leva (obrigatório) |
| Contrato (`ContratoPdfService`) | Sim, com dados do contratante | Leva; já tinha o aviso curto |
| Recibo (`ReciboPdfService`) | Sim, com nome e valor | Leva; não tinha aviso |
| Plano de corte (`PlanoCortePdf`) | Não, vai para a produção | Não leva |
| Projeto de têmpera (`ProjetoTemperaPdf`) | Não, vai ao fornecedor de têmpera | Não leva |
| Resumo fiscal (`ResumoFiscalPdfGerador`) | Não, vai ao contador | Não leva (tem rodapé fiscal próprio) |

Justificativa: o aviso é dirigido ao titular, então só entra onde o titular recebe o documento. Nos de produção ele só confundiria e ocuparia espaço.

## D2: Onde o bloco fica no PDF

O rodapé tem 48 pt de altura e três linhas de 6,5 pt não cabem sem invadir a margem. O bloco fecha o conteúdo, depois da assinatura e do total, com corpo de 7,5 pt e filete ciano. Se não couber, vai inteiro para a página seguinte (`garantir`). O rodapé comum (nome, slogan, página) fica como está. A linha curta da HU-32 sai do rodapé para não duplicar.

## D3: De onde vem o endereço do site

`arte-vidros.url-publica` (`ARTE_VIDROS_URL_PUBLICA`) já monta o link do 3D (`Projeto3dService`) e o da proposta (`PropostaService`). `EmpresaPdfService` passa a lê-la e a entrega em `EmpresaPdf.siteUrl`, então todo PDF recebe o mesmo endereço sem nova variável. A barra final é removida.

## D4: Contato de privacidade

Campo opcional em `dados_vidracaria`, texto livre curto (e-mail ou telefone), 120 caracteres. É dado de contato da empresa, mas pode ser telefone ou e-mail de pessoa, então segue o padrão dos vizinhos: coluna `TEXT` cifrada por `CifradorCampo` e entrada no `InventarioProtegido`, o que a inclui na troca de chave. Sem índice cego: nunca é pesquisado. Precedência no PDF: contato de privacidade, depois telefone e e-mail, depois nada.

## D5: Página pública

Rota `/privacidade` no grupo `(site)` (layout público do site institucional, salto para o conteúdo e CSS próprio), estática. Não há `proxy.ts` nem `middleware.ts`: `/sistema` é protegido por `SessaoGuarda` no cliente, então uma rota fora de `/sistema` já é pública. O Vercel a serve como página estática. O texto não busca dados da vidraçaria: a razão social e o CNPJ estão no PDF, e a página os aponta ali (nada novo exposto e nenhuma chamada à API). O contato aponta para o rodapé dos documentos e para o site.

## D6: Texto

Termos gerais, sem prazo em anos, sem nome de pessoa e sem técnica (diz "dados cifrados e acesso restrito", não o algoritmo). Bases legais: execução de contrato e procedimentos preliminares (art. 7, V), obrigação legal (art. 7, II) e legítimo interesse quando couber (art. 7, IX). Os direitos seguem o art. 18. Revisão jurídica e contábil pendente (lacunas).
