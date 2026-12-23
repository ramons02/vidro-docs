# HU-02: Trocar a senha no primeiro acesso

**Como** Administrador,
**quero** criar a minha própria senha quando entro pela primeira vez com a senha provisória,
**para** que só eu conheça a minha senha de acesso.

**Módulo:** Acesso
**Fase:** MVP

## Critérios de aceite
1. **Dado** uma conta com senha provisória, **quando** a pessoa entrar com ela, **então** vê a tela "Crie sua nova senha" e não acessa o sistema antes de trocar.
2. **Dado** a tela de troca, **quando** a nova senha tiver menos de 8 caracteres, ou não tiver letra e número, ou for igual à provisória, ou a confirmação for diferente, **então** o botão "Salvar e entrar" fica desabilitado.
3. **Dado** a tela de troca, **quando** a pessoa digitar a nova senha, **então** vê, em tempo real, quais das quatro regras já foram cumpridas.
4. **Dado** uma senha nova válida, **quando** a pessoa tocar em "Salvar e entrar", **então** a senha é gravada, a provisória deixa de valer, a pessoa entra no sistema e vê "Senha alterada com sucesso".
5. **Dado** que a senha foi trocada, **quando** alguém tentar entrar com a provisória, **então** o acesso é recusado.
6. **Dado** a tela de troca, **quando** a pessoa tocar em "Cancelar e sair", **então** volta ao login e a provisória continua valendo.
7. **Dado** os campos de senha, **quando** a pessoa tocar em "Mostrar", **então** os dois campos exibem os caracteres.

## Regras e observações
- Regras da nova senha: mínimo de 8 caracteres, ao menos 1 letra e 1 número, diferente da provisória, e confirmação igual.
- A confirmar: prazo de validade da senha provisória.

## Fora do escopo
- Troca de senha periódica obrigatória.
- Troca voluntária de senha por quem já tem conta (pode virar uma HU própria).

## Dependências
- HU-01 e HU-04.
