# Plano de implementação: HU-21 Cadastrar fornecedores

**Branch**: `021-hu-21-cadastrar-fornecedores` | **Data**: 2026-12-23 | **Spec**: [spec.md](./spec.md)

## Resumo

Cadastro de fornecedores (nome, contato, o que fornece, prazo médio) com lista na tela Materiais, vínculo opcional a materiais, remoção que oferece inativar quando há uso e reativação. A API ganha o módulo `business/fornecedores` e uma migração que acrescenta `fornecedor_id` em `materiais`; o app ganha a seção Fornecedores.

## Contexto técnico

- **Linguagem**: Java 25 (API); TypeScript estrito (app).
- **Dependências**: as da HU-01 (Spring Boot, JDBC, Flyway, PostgreSQL, Security); sem novas.
- **Armazenamento**: PostgreSQL (`fornecedores`, `fornecedor_categorias`, coluna em `materiais`).
- **Testes**: JUnit 5, MockMvc e Testcontainers (API); Vitest e Testing Library (app); Playwright em 320, 390 e 820 px.
- **Plataforma**: Docker Compose; PWA em celular e tablet.
- **Desempenho**: lista de até 100 fornecedores em 2 s (SC-005).
- **Restrições**: exige conexão; sem emoji; sem menção a IA; sem backup.
- **Escala**: dezenas de fornecedores.

## Verificação da constituição

| Princípio | Situação |
|---|---|
| I Uso próprio, perfil único | Atende: só Administrador, sem recurso especulativo (um fornecedor por material). |
| II Celular e tablet, offline | Atende: layout verificado em 320/390/820; cadastro exige conexão, como a HU-22 delimita. |
| III Identidade e pt-BR | Atende: textos em português, sem emoji. |
| IV Cálculos testados | Não se aplica (sem cálculo); prazo e telefone têm testes de validação. |
| V Segurança e LGPD | Atende: rotas protegidas, contato sem log, dados fictícios nos exemplos. |
| VI Especificação antes do código | Atende: esta pasta; decisões em `analise.md`. |

Sem violações; a tabela de complexidade não se aplica.

## Estrutura do projeto

### Documentação

```text
vidro-docs/specs/021-hu-21-cadastrar-fornecedores/
├── spec.md  plan.md  research.md  data-model.md  quickstart.md  tasks.md  analise.md
├── contracts/fornecedores.md
└── checklists/requisitos.md
```

### Código (repositórios irmãos)

```text
vidro-api/
├── src/main/java/br/com/artevidros/business/
│   ├── fornecedores/   (FornecedorModel, FornecedorDTO, FornecedorRequest, FornecedorMapper, FornecedorRepository,
│   │                    FornecedorService, FornecedorUsoService, FornecedorValidation, FornecedorController, CategoriaFornecedor)
│   └── materiais/      (extensão da HU-06: fornecedorId em Model, Request, DTO e Repository)
├── src/main/resources/db/migration/  (V21_1__criar_fornecedores.sql, V21_2__vincular_fornecedor_aos_materiais.sql)
└── src/test/java/br/com/artevidros/fornecedores/

vidro-app/
└── src/
    ├── app/sistema/materiais/        (seção Fornecedores)
    ├── components/fornecedores/      (FornecedorLista, FornecedorForm, FornecedorSelect)
    ├── lib/fornecedores/             (cliente da API, formatação de telefone)
    └── tests/ e e2e/
```

`vidro-infra` não muda.

## Fases

1. **API**: migrações, módulo `fornecedores`, regras de uso e inativação.
2. **Vínculo**: extensão do material (HU-06) e chave estrangeira de `envios_tempera` (HU-16).
3. **App**: seção Fornecedores, formulário, escolha no material.
4. **Verificação**: testes, 320/390/820, quickstart.

## Riscos

- A HU-06 ainda pode mudar nomes de classes de material: ajustar o vínculo (D3) ao que existir.
- A HU-26 precisa registrar seu uso em `FornecedorUsoService` caso crie vínculo próprio com fornecedor.
