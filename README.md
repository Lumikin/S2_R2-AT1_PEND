1) Crie uma página estilizada onde o usuário possa digitar seu nome em um campo de texto e, ao clicar em um botão, uma mensagem seja exibida na tela.
Ao clicar no botão:
- Capturar o valor digitado no campo input utilizando a propriedade .value:
- Exibir uma mensagem na página utilizando o nome digitado.

2) Crie uma página estilizada contendo um texto e um botão.
Quando o usuário clicar no botão, o texto exibido na página deverá ser alterado utilizando JavaScript.
Exemplo
Texto inicial: "Clique no botão para mudar este texto."
Texto após clicar no botão: "Texto alterado com JavaScript!"

3) Crie uma página estilizada que permita adicionar itens em uma lista dinamicamente utilizando JavaScript.
A página deve conter:
Um input do tipo texto
Um botão para adicionar o item
Uma lista (ul) inicialmente vazia

Ao clicar no botão:
O texto digitado no input deve ser capturado
Um novo item (li) deve ser criado dinamicamente
O item deve ser adicionado dentro da lista (ul)

4) Para esta tarefa, o instrutor irá disponibilizar um arquivo HTML pronto, contendo:
Estrutura da página
Componentes do Bootstrap
IDs e classes necessários para manipulação via JavaScript
O objetivo será implementar as funcionalidades utilizando apenas JavaScript.
Implemente as funcionalidades abaixo usando apenas JavaScript:
Ao clicar em Adicionar:
Ler o texto digitado no campo input.
Verificar se o campo está vazio.
Caso esteja vazio: Exibir uma mensagem de aviso utilizando Bootstrap em vermelho. Exemplo: "Tarefa vazia!"
Caso esteja preenchido:
- Criar dinamicamente um elemento (li)
- Inserir o texto da tarefa dentro do (li)
- Adicionar o (li) na lista (ul)
- Limpar o campo input
- Exibir uma mensagem de sucesso informando que a tarefa foi adicionada.
5) Crie uma funcionalidade que permita remover tarefas da lista criada dinamicamente.
Cada tarefa adicionada deverá possuir um botão para exclusão.
Ao adicionar uma tarefa:
Criar um elemento (li)
Inserir o texto da tarefa
Criar um botão Remover
Adicionar o botão dentro do (li)
Quando o usuário clicar no botão Remover: A tarefa correspondente deve ser removida da lista.

6) Implemente uma funcionalidade que permita marcar uma tarefa da lista como concluída.
Cada tarefa adicionada deverá possuir um campo do tipo checkbox que permita ao usuário alterar o estado da tarefa.
Cada item da lista deve conter:
Texto da tarefa
Um campo de seleção (checkbox) para indicar se a tarefa foi concluída  
Botão de remover
Quando o usuário marcar o checkbox da tarefa:
A aparência da tarefa deve ser alterada para indicar que ela foi concluída.
Dica:
Para detectar quando o usuário marca ou desmarca o checkbox, utilize o evento chenge.
Para verificar se o checkbox está marcado, utilize a propriedade: checked