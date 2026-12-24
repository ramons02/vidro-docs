# HU-32: Proteger dados pessoais conforme a LGPD

**Como** Administrador,
**quero** que os dados pessoais de clientes, fornecedores e usuários fiquem protegidos no banco, no aparelho e nas respostas do sistema, e atender os pedidos dos titulares,
**para** cumprir a LGPD (Lei 13.709/2018) e não expor ninguém em caso de vazamento.

**Módulo:** Segurança e privacidade
**Fase:** F2

## Critérios de aceite

### Proteção no banco
1. **Dado** o banco de produção, **quando** alguém obtiver uma cópia dele, **então** nome, telefone, e-mail, endereço, documento e demais dados pessoais listados na especificação não aparecem em claro em nenhuma coluna nem arquivo.
2. **Dado** dados já gravados em claro antes desta HU, **quando** a migração rodar, **então** todos passam a ficar protegidos, sem perda e com possibilidade de voltar atrás até a remoção final dos valores em claro.
3. **Dado** a busca de clientes e o login por e-mail, **quando** usados, **então** continuam funcionando sem expor o valor.

### Chave
4. **Dado** a chave de proteção, **quando** for trocada, **então** nenhum dado se perde, os índices de busca são regravados e o login segue funcionando durante a troca.
5. **Dado** que não há backup do banco, **quando** a chave se perder, **então** os dados protegidos são irrecuperáveis; por isso a chave tem guarda em dois lugares independentes e o ensaio de conferência é feito periodicamente.

### Mostrar o mínimo
6. **Dado** listas e detalhes, **quando** o dado completo não for necessário, **então** telefone, e-mail e documento aparecem mascarados e o completo exige uma ação explícita.
7. **Dado** o app, **quando** o administrador sair, **então** os dados pessoais guardados no aparelho são apagados e, enquanto ficarem, estão cifrados.

### Direitos do titular
8. **Dado** um cliente ou fornecedor que peça acesso aos seus dados, **quando** o administrador gerar o relatório, **então** recebe tudo o que o sistema guarda sobre a pessoa.
9. **Dado** um pedido de correção, **quando** o administrador editar o cadastro, **então** o dado novo vale daí em diante, e documentos já emitidos e assinados não mudam.
10. **Dado** um pedido de eliminação, **quando** o administrador confirmar, **então** o cadastro é eliminado, ou anonimizado quando houver obrigação legal de guarda, e a solicitação fica registrada.

## Regras e observações
- Atende ao Princípio V da constituição.
- Sem backup (decisão dos donos): guardar a chave e ensaiar a troca são parte da entrega.
