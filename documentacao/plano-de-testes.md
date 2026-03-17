# Plano de Testes – Desafio QA | Contato Seguro

## 1. Introdução

Este documento descreve o plano de testes aplicado ao desafio técnico de QA – **Contato Seguro**.  
O objetivo é validar as funcionalidades do sistema de **Cadastro de Usuários vinculados a Empresas**, garantindo a aderência às regras de negócio, a qualidade da aplicação e a identificação de falhas no frontend e na API.

---

## 2. Objetivo dos Testes

- Validar o funcionamento do CRUD de usuários
- Garantir que as regras de negócio sejam respeitadas
- Identificar inconsistências entre Frontend, Backend e documentação da API
- Documentar bugs e oportunidades de melhoria
- Automatizar cenários críticos utilizando Cypress

---

## 3. Escopo dos Testes

- Cadastro de usuário
- Listagem de usuários
- Edição de usuário
- Exclusão de usuário
- Integração do Frontend com a API
- Endpoints da API de Usuário e Empresa

---

## 4. Regras de Negócio Validadas

Para o cadastro de usuário, os seguintes campos são obrigatórios:

- Nome completo
- E-mail corporativo
- Telefone
- Data de nascimento
- Empresa vinculada

---

## 5. Tipos de Testes Executados

### 5.1 Testes Manuais

- Testes exploratórios no frontend
- Validação visual e de usabilidade
- Identificação de falhas funcionais

### 5.2 Testes Funcionais

- Fluxo feliz de cadastro de usuário
- Validação de campos obrigatórios
- Validação de mensagens de erro

### 5.3 Testes Automatizados – Frontend (E2E)

- Automatização de cenários críticos do cadastro de usuário
- Simulação da navegação real do usuário
- Validação de comportamento da interface

### 5.4 Testes Automatizados – API

- Validação de status codes
- Validação de payloads e respostas
- Testes de criação, consulta, atualização e exclusão de usuários
- Identificação de inconsistências entre documentação e comportamento real da API

---

## 6. Estratégia de Testes

A estratégia adotada foi:

1. Análise exploratória inicial do sistema
2. Identificação de regras de negócio
3. Criação de cenários Gherkin para documentação
4. Execução de testes manuais no frontend
5. Registro de bugs encontrados
6. Automação de cenários críticos no frontend (E2E)
7. Automação de testes diretos na API
8. Documentação completa dos resultados

---

## 7. Ferramentas Utilizadas

- **Cypress** – Automação E2E e testes de API
- **JavaScript**
- **Node.js**
- **Docker / Docker Compose**
- **VS Code**

---

## 8. Ambiente de Testes

- Sistema operacional: Windows
- Execução local via Docker
- Backend: API REST
- Frontend: Aplicação Web
- Banco de dados: MySQL (via Docker)

---

## 9. Critérios de Entrada

- Aplicação em execução via Docker
- Frontend e API acessíveis localmente
- Dependências do projeto instaladas

---

## 10. Critérios de Saída

- Execução dos cenários planejados
- Bugs documentados no relatório de bugs
- Testes automatizados implementados e executados
- Evidências coletadas (prints e vídeos)
- Documentação finalizada

---

## 11. Riscos Identificados

- Inconsistência entre regra de negócio e validações da API
- Dependência de dados pré-existentes para testes de API
- Funcionalidades críticas (editar/excluir) não funcionais no frontend
- Falhas que impactam diretamente a integridade dos dados

---

## 12. Entregáveis

- Plano de Testes
- Cenários Gherkin
- Relatório de Bugs
- Testes automatizados (Frontend e API)
- Evidências (prints e vídeos)
- README com instruções de execução

---
