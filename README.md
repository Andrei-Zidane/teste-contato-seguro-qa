# Desafio Técnico – QA - Contato Seguro

Este repositório contém a solução do desafio técnico para a vaga de **QA**, contemplando testes manuais, documentação, testes automatizados End-to-End (E2E) no Frontend e testes automatizados de API, conforme as especificações propostas no desafio.

---

## Objetivo do Desafio

Validar as funcionalidades do sistema de **Cadastro de Usuários**, identificando falhas, documentando bugs e automatizando cenários críticos, garantindo o correto funcionamento da aplicação tanto no Frontend quanto na API.

---

## Tipos de Teste Realizados

- Testes manuais exploratórios no Frontend  
- Testes funcionais  
- Testes automatizados End-to-End (E2E) no Frontend  
- Testes automatizados de API utilizando Cypress  
- Documentação de cenários utilizando Gherkin (BDD – apenas para documentação)

---

## Tecnologias Utilizadas

- **Cypress** (automação E2E e API)
- **JavaScript**
- **Node.js**
- **Docker**
- **Docker Compose**

---

## Estrutura do Projeto
cypress/
└─ e2e/
├─ frontend/
│ └─ user.e2e.cy.js
└─ api/
└─ user.api.cy.js

docs/
├─ plano-de-teste.md
├─ cenarios-gherkin.md
└─ relatorio-de-bugs.md

cypress.config.js
package.json
README.md

---

## Como Executar o Projeto

### Subir a aplicação
Certifique-se de que o Docker esteja em execução e rode:

```bash
docker compose up -d
```

### Instalar as dependências
Na raiz do projeto, execute:

```bash
npm install
```

### Executar os testes automatizados

#### Abrir interface do Cypress:
```bash
npx cypress open
```

#### Executar testes em modo headless:
```bash
npx cypress run
```

---

## Testes Automatizados

### Testes E2E (Frontend)

Foram automatizados cenários críticos do fluxo de **Cadastro de Usuário**, incluindo:

- Fluxo feliz (cadastro com dados válidos)
- Validação de campos obrigatórios (nome, telefone, empresa)
- Validação de regras de negócio
- Validação de comportamentos inconsistentes da aplicação

 **Observação importante:**
Alguns testes E2E falham propositalmente devido a bugs indetificados na aplicação, como o comportamento incorreto ao tentar salvar um usuário sem selecionar empresa.
Esses comportamentos estão devidamente documentados no relatório de bugs.

---

### Testes de API

Foram criados testes automatizados para validar os principais endpoints da API, incluindo:

- Verificação de status code
- Validação do corpo das respostas
- Testes de criação, listagem, busca, exclusão e atualização de usuários
- Identificação de inconsistências entre regra de negócio e validações da API

---

## Bugs e Melhorias Identificados

Todos os bugs e melhorias encontrados durante os testes manuais e automatizados estão documentados no arquivo:

```
docs/relatorio-de-bugs.md
```

Entre os principais pontos identificados:

- Falha no fluxo de edição de usuários
- Exclusão de usuários sem efeito real na listagem
- Validação incorreta de campos obrigatórios
- Problemas de usabilidade no cadastro de usuário
- Dropdown de empresas sobrepondo o botão **Salvar**
- Delay na atualização da listagem após o cadastro

---

## Documentação Complementar

- Plano de Teste: `docs/plano-de-teste.md`
- Cenários Gherkin: `docs/cenarios-gherkin.md`
- Relatório de Bugs: `docs/relatorio-de-bugs.md`

---

## Autor
Desafio realizado por **Andrei Zidane Mendes Martins**.
