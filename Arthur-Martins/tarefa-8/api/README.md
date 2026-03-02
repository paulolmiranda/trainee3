## Estrutura adicionada para estudo de Async/Await

Para facilitar o entendimento prático sobre Promises e async/await, foi criada uma pasta específica para exemplo didático:

api/exemplo.async-await/exemplo.js

Essa pasta contém um exemplo isolado que simula uma operação assíncrona (como uma consulta ao banco de dados), permitindo visualizar:

O objetivo desse exemplo é separar o código didático do código principal da aplicação, mantendo organização e clareza.

---

## Refatoração do UsersService

Além do exemplo isolado, o `UsersService` foi refatorado para utilizar `async/await` nos métodos do CRUD.

Anteriormente, os métodos retornavam diretamente uma `new Promise()`.

Essa etapa consolidou o aprendizado ao aplicar o conceito tanto de forma isolada (exemplo didático) quanto em um cenário real (backend com banco de dados).