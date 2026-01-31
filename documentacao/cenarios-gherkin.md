# Cenários Gherkin – Desafio QA | Contato Seguro

Funcionalidade: Cadastro de Usuário
  Como um usuário do sistema
  Quero cadastrar usuários
  Para que eles possam ser gerenciados na aplicação

  Cenário: Cadastrar usuário com dados válidos (Fluxo feliz)
    Dado que estou na tela de cadastro de usuário
    Quando preencho todos os campos obrigatórios com dados válidos
    E seleciono uma empresa válida
    E clico em "Salvar"
    Então o sistema deve cadastrar o usuário com sucesso
    E o formulário deve ser fechado
    E o usuário deve aparecer na listagem

  Cenário: Não permitir cadastro de usuário sem nome
    Dado que estou na tela de cadastro de usuário
    Quando preencho todos os campos obrigatórios exceto o nome
    E seleciono uma empresa válida
    E clico em "Salvar"
    Então o sistema deve impedir o cadastro
    E deve exibir uma mensagem informando que o campo nome é obrigatório

  Cenário: Não permitir cadastro de usuário sem telefone
    Dado que estou na tela de cadastro de usuário
    Quando preencho todos os campos obrigatórios exceto o telefone
    E seleciono uma empresa válida
    E clico em "Salvar"
    Então o sistema deve impedir o cadastro
    E deve exibir uma mensagem informando que o campo telefone é obrigatório
    Mas o sistema permite o cadastro (BUG)

  Cenário: Não permitir cadastro de usuário sem empresa selecionada
    Dado que estou na tela de cadastro de usuário
    Quando preencho todos os campos obrigatórios
    E não seleciono nenhuma empresa
    E clico em "Salvar"
    Então o sistema deveria impedir o cadastro
    E permitir que o usuário corrija o campo empresa
    Mas o sistema retorna para a listagem (BUG)

---

Funcionalidade: Edição de Usuário
  Como um usuário do sistema
  Quero editar um usuário existente
  Para atualizar suas informações

  Cenário: Editar usuário existente
    Dado que existe um usuário cadastrado no sistema
    Quando seleciono a opção de editar usuário
    Então o sistema deveria abrir a tela de edição com os dados preenchidos
    Mas nenhuma ação ocorre ao clicar em editar (BUG)

---

Funcionalidade: Exclusão de Usuário
  Como um usuário do sistema
  Quero excluir um usuário
  Para removê-lo da aplicação

  Cenário: Excluir usuário existente
    Dado que existe um usuário cadastrado no sistema
    Quando seleciono a opção de excluir usuário
    E confirmo a exclusão
    Então o sistema deve exibir uma mensagem de sucesso
    Mas o usuário continua aparecendo na listagem após atualizar a página (BUG)

---

