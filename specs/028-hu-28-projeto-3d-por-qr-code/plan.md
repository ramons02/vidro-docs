# Plano de implementação: HU-28

**Branch**: `028-hu-28-projeto-3d-por-qr-code` | **Spec**: [spec.md](./spec.md)

## Resumo

Link público por orçamento, QR Code na proposta e no PDF, link na mensagem do WhatsApp, página 3D e, opcionalmente, a peça sobre a foto do local. API no módulo `business/projeto3d` e ajustes em `business/propostas`; app na rota `/3d/[token]`, na proposta e numa tela de posicionamento. Dependências novas: `com.google.zxing:core` e `javase`; `three` (carga dinâmica).

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I | Atende: uma foto, um item, sem galeria nem arquivo 3D |
| II | Atende: 320, 390 e 820 px; recurso só online |
| III | Atende |
| IV | Atende: geometria e posição relativa testadas antes |
| V | Atende com exceção declarada: duas leituras públicas por token; a foto pode conter dado pessoal e tem aviso, remoção de metadados e exclusão |
| VI | Atende |

## Fases

1. Link, QR Code e página com a peça. 2. PDF e WhatsApp. 3. Foto e posicionamento. 4. Infra e verificação.

## Riscos

- **Produção**: `vidro-infra/producao/compose.yaml` não define `ARTE_VIDROS_URL_PUBLICA` nem volume para `ARTE_VIDROS_ARQUIVOS`. Sem isso o link sai como `localhost` e a gravação de arquivos falha. Vale também para a HU-13 e deve ser corrigido antes de ela ir para produção.
- Link vazado expõe medidas e a foto: desativar o link.
- Disco sem backup: foto perdida não é recuperada.
- Posicionamento manual pode ficar pouco realista: é ilustração.
