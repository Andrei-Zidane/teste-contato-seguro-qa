# Relatório de Bugs – Teste - Contato Seguro 

Este documento descreve os bugs e melhorias identificados durante testes manuais no Frontend da aplicação (CRUD de Usuários).

---

## [BUG-01] Não é possível editar usuário

**Tipo:** Bug  
**Módulo:** Listagem de Usuários  
**Severidade:** Alta  

### Descrição
Ao tentar editar um usuário existente, nenhuma ação é executada pelo sistema.

### Passos para Reproduzir
1. Acessar a listagem de usuários
2. Selecionar um usuário existente
3. Clicar na opção **Editar**

### Resultado Esperado
O sistema deveria abrir a tela de edição do usuário com os dados previamente preenchidos.

### Resultado Atual
Ao clicar em editar, nenhuma ação ocorre.

### Evidência
[BUG-01 – Não é possível editar usuário](documentacao/evidencias/videos_bugs/bug-01_problema_editar_usuario.mp4)
  
---

## [BUG-02] Exclusão de usuário não remove o registro da lista

**Tipo:** Bug  

**Módulo:** Listagem de Usuários  
**Severidade:** Alta  

### Descrição
Ao excluir um usuário, o sistema informa sucesso atravez de um pop-up, porém o usuário continua aparecendo na listagem.

### Passos para Reproduzir
1. Acessar a listagem de usuários
2. Selecionar um usuário existente
3. Clicar em **Excluir**
4. Confirmar a exclusão no pop-up
5. Atualizar a página

### Resultado Esperado
O usuário deveria ser removido da listagem imediatamente após a exclusão.

### Resultado Atual
O sistema exibe um pop-up informando sucesso, porém o usuário permanece na lista mesmo após atualizar a página.

### Evidência
[BUG-02 – Não remove usuário da lista](documentacao/evidencias/videos_bugs/bug-02_exclusao_de_usuario.mp4)

---

## [BUG-03] Fluxo de criação de usuário é interrompido ao não selecionar empresa

**Tipo:** Bug  
**Módulo:** Cadastro de Usuário  
**Severidade:** Média  

### Descrição
Ao tentar criar um usuário sem selecionar a empresa, o sistema exibe uma mensagem de erro e retorna para a tela anterior, impedindo a correção do campo.

### Passos para Reproduzir
1. Acessar a tela de cadastro de usuário
2. Preencher os campos obrigatórios
3. Não selecionar nenhuma empresa
4. Clicar em **Salvar**
5. Confirmar o pop-up de erro

### Resultado Esperado
O sistema deveria manter o usuário na tela de cadastro, permitindo selecionar a empresa corretamente.

### Resultado Atual
Após clicar em "OK" no pop-up, o sistema retorna para a tela anterior.

### Evidência
[BUG-03 – Fluxo de criação interrompido sem add empresa ](documentacao/evidencias/videos_bugs/bug-03_salvar_sem_empresa.mp4)
---

## [BUG-04] Sistema permite cadastro de usuário sem telefone obrigatório

**Tipo:** Bug  
**Módulo:** Cadastro de Usuário  
**Severidade:** Alta  

### Descrição
O sistema permite o cadastro de um usuário sem o preenchimento do campo telefone, embora o campo seja obrigatório conforme a regra de negócio.

### Passos para Reproduzir
1. Acessar a tela de cadastro de usuário
2. Preencher todos os campos obrigatórios
3. Deixar o campo telefone vazio
4. Selecionar uma empresa válida
5. Clicar em **Salvar**

### Resultado Esperado
O sistema deveria impedir o cadastro do usuário e exibir uma mensagem informando que o campo telefone é obrigatório.

### Resultado Atual
O sistema permite o cadastro do usuário mesmo com o campo telefone não preenchido.

### Evidência
![BUG-04 - Campo telefone obrigatório](evidencias/frontend_bugs_prints/bug-04_telefone.png)

---

## [BUG-05] Dropdown de seleção de empresa sobrepõe o botão Salvar

**Tipo:** Bug  
**Módulo:** Cadastro de Usuário  
**Severidade:** Média  

### Descrição
Ao selecionar uma empresa no campo de autocomplete, o dropdown permanece aberto e sobrepõe o botão "Salvar", impedindo a finalização do cadastro do usuário.

### Passos para Reproduzir
1. Acessar a tela de cadastro de usuário
2. Preencher os campos obrigatórios
3. Digitar no campo de empresa e selecionar uma opção
4. Tentar clicar no botão **Salvar**

### Resultado Esperado
O dropdown de empresas deveria fechar automaticamente após a seleção, permitindo a interação com o botão Salvar.

### Resultado Atual
O dropdown permanece aberto e cobre o botão Salvar, impedindo o clique.

### Evidência
![BUG-04 - Campo telefone obrigatório](evidencias/frontend_bugs_prints/bug-05_dropdow_sobrepoem_salvar.png)

![BUG-04 - Campo telefone obrigatório](evidencias/frontend_bugs_prints/bug-05_dropdow_sobrepoem_salvar_1.png)

---

## [BUG-06] Listagem de usuários demora para refletir novo cadastro

**Tipo:** Bug  
**Módulo:** Listagem de Usuários  
**Severidade:** Baixa  

### Descrição
Após o cadastro de um novo usuário, a listagem demora alguns segundos para exibir o registro recém-criado, podendo gerar dúvida ao usuário.

### Resultado Esperado
O usuário recém-cadastrado deveria aparecer imediatamente na listagem.

### Resultado Atual
O usuário aparece na listagem apenas após alguns segundos.

---

## [BUG-07] Inconsistência entre Regra de Negócio e Validação da API no Cadastro de Usuário

**Tipo:** Bug  
**Módulo:** API / Regra de Negócio 
**Severidade:** Alta  

### Descrição
A API de criação de usuários (`POST /api/user/create`) não valida todos os campos obrigatórios definidos na regra de negócio do sistema. Enquanto o frontend exige campos como telefone e data de nascimento, a API permite a criação do usuário sem essas informações, causando inconsistência entre frontend, backend e regra de negócio.

### Ambiente
- Backend: API (Docker)
- Endpoint: `POST /api/user/create`
- Método: POST
- Ambiente de teste: Local (Docker)
- Ferramenta de teste: Cypress

### Passos para reprodução
1. Enviar uma requisição POST para o endpoint `/api/user/create`
2. Informar apenas os campos abaixo no body da requisição:

```json
{
  "name": "Usuário API",
  "e-mail": "usuario.api@empresa.com",
  "companies": ["Empresa 1"]
}
```
3. Executar a requisição

### Resultado esperado

A API deveria retornar erro (400 Bad Request), impedindo a criação do usuário, pois campos obrigatórios definidos na regra de negócio (telefone e data de nascimento) não foram informados.

### Resultado atual

A API retorna sucesso (201 Created) e cria o usuário apenas com nome, e-mail e empresa, ignorando campos obrigatórios definidos na regra de negócio.

### Impacto

Permite a criação de usuários incompletos, comprometendo a integridade dos dados e gerando inconsistência entre frontend e backend.

### Evidências

Teste automatizado de API executado via Cypress

Resposta HTTP 201 Created mesmo sem campos obrigatórios

---

## [BUG-08] API depende de dados pré-existentes não documentados para criação de usuário

**Tipo:** Bug
**Módulo:** API  
**Severidade:** Média  

### Descrição
A API de criação de usuários (`POST /api/user/create`) exige implicitamente a existência prévia de dados relacionados (empresa), porém essa dependência não está documentada. Ao enviar um payload conforme a documentação da API, a requisição falha com erro genérico, dificultando o entendimento da causa do problema.

### Ambiente
- Backend: API (Docker)
- Endpoint: `POST /api/user/create`
- Método: POST
- Ambiente de teste: Local (Docker)
- Ferramenta de teste: Cypress

### Passos para reprodução
1. Garantir que não exista uma empresa previamente cadastrada com o nome informado
2. Enviar uma requisição POST para o endpoint `/api/user/create`
3. Informar os campos conforme a documentação da API:

```json
{
  "name": "Usuário API",
  "e-mail": "usuario.api@empresa.com",
  "companies": ["Empresa Inexistente"]
}
```
4. Executar a requisição

### Resultado esperado

A API deveria retornar uma mensagem clara informando que a empresa informada não existe ou que é necessário fornecer um identificador válido de empresa.

### Resultado atual

A API retorna erro genérico (400 Bad Request) com a mensagem "invalid data!", sem indicar que a falha está relacionada à inexistência da empresa informada.

### Impacto

Dificulta a integração com a API, pois consumidores não conseguem identificar a causa real do erro, além de criar dependência implícita de dados pré-existentes não documentados.

### Evidências

Teste automatizado de API executado via Cypress

Resposta HTTP 400 Bad Request com mensagem genérica "invalid data!"

---

## [BUG-09] Exclusão de usuário retorna sucesso, mas não remove o registro do sistema

**Tipo:** Bug  
**Módulo:** API – Exclusão de Usuário (DELETE)  
**Severidade:** Alta

### Descrição
O endpoint de exclusão de usuário (`DELETE /api/user/{id}/delete`) retorna sucesso na resposta da API, porém o usuário continua existindo no sistema. Após a exclusão, o registro ainda é retornado em novas consultas, indicando falha na efetiva remoção dos dados.

### Ambiente
- Backend: API (Docker)
- Endpoint: `DELETE /api/user/{id}/delete`
- Método: DELETE
- Ambiente de teste: Local (Docker)
- Ferramenta de teste: Cypress

### Passos para reprodução
1. Garantir a existência de um usuário cadastrado
2. Enviar uma requisição DELETE para o endpoint `/api/user/{id}/delete`, informando um ID válido
3. Validar a resposta da API
4. Realizar uma nova consulta ao endpoint `GET /api/user` ou `GET /api/user/{id}`

### Resultado esperado
O usuário deveria ser removido do sistema, não sendo mais retornado em consultas posteriores.

### Resultado atual
A API retorna sucesso na exclusão (`200 OK`), porém o usuário continua existindo e sendo retornado em novas consultas.

### Impacto
Compromete a integridade do CRUD de usuários, gerando inconsistência entre a resposta da API e o estado real dos dados, além de impactar funcionalidades de frontend que dependem da exclusão correta.

### Evidências
- Teste automatizado de API executado via Cypress
- Resposta HTTP `200 OK` no DELETE
- Usuário ainda presente após nova consulta via GET

---

## [BUG-10] Atualização de usuário via API não persiste alterações nos dados

**Tipo:** Bug  
**Módulo:** API – Atualização de Usuário (PATCH)  
**Severidade:** Alta

### Descrição
O endpoint de atualização de usuário (`PATCH /api/user/{id}/update`) responde à requisição, porém as alterações enviadas não são persistidas no sistema. Após a atualização, os dados do usuário permanecem inalterados tanto no backend quanto no frontend, indicando falha no processo de update.

### Ambiente
- Backend: API (Docker)
- Endpoint: `PATCH /api/user/{id}/update`
- Método: PATCH
- Ambiente de teste: Local (Docker)
- Ferramenta de teste: Cypress

### Passos para reprodução
1. Garantir a existência de um usuário cadastrado
2. Enviar uma requisição PATCH para o endpoint `/api/user/{id}/update`, informando um ID válido e novos dados
3. Validar a resposta da API
4. Consultar novamente o usuário através do endpoint `GET /api/user/{id}` ou pela listagem no frontend

### Resultado esperado
Os dados do usuário deveriam ser atualizados e refletidos corretamente tanto no backend quanto no frontend.

### Resultado atual
A API responde à requisição de atualização, porém os dados do usuário permanecem inalterados após a execução do PATCH.

### Impacto
Impede a funcionalidade de edição de usuários, quebrando o fluxo de atualização do CRUD e impactando diretamente o funcionamento do frontend.

### Evidências
- Teste automatizado de API executado via Cypress
- Resposta da API ao PATCH sem persistência das alterações
- Dados inalterados após nova consulta via GET e verificação no frontend

---

# Melhorias Identificadas

## [MELHORIA-01] Falta de indicação de campos obrigatórios

**Tipo:** Melhoria  
**Módulo:** Cadastro de Usuário  

### Descrição
O sistema não informa visualmente quais campos são obrigatórios no formulário de cadastro de usuário.

### Sugestão
Adicionar um asterisco (*) ou outro indicador visual nos campos obrigatórios para melhorar a experiência do usuário.

---
