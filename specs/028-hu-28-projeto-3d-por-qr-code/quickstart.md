# Guia rápido de validação: HU-28

1. Abrir a proposta: QR Code "Veja em 3D". Gerar o PDF e ler o QR Code.
2. Enviar por WhatsApp: a mensagem tem o link do PDF e o link 3D.
3. Abrir o link em janela anônima: girar, aproximar, reiniciar. Sem a opção de ambiente.
4. Anexar uma foto fictícia com localização nos metadados, posicionar e salvar.
5. Abrir o link: "Ver no ambiente" com a peça no mesmo lugar, no celular e no tablet. Baixar a foto: sem metadados.
6. Desativar o link: 404 na página e na foto. Gerar novo link.
7. Conferir a resposta pública (sem nome, valor ou número) e os registros (sem token).
8. Telas em 320, 390 e 820 px.

Automatizados: `mvn test`; `npm test`, `npm run typecheck`, `npm run build`, `npm run test:e2e`.
