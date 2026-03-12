Desafio RxJS

O desafio tem como objetivo criar um sistema de monitoramento Reativo 

1- Como rodar o projeto:

instalar as dependencia do projeto
-npm install

Depois execulte o script principal
-npx ts-node src/main.ts

2- Descrição do que cada stream faz: 

-stream gps$: Responsavel por informar o Id do entregado, a latitudo e a longitude e a velocidade do entregador sendo emitida as informações a cada 1 segundo.

-stream pedido$: Responsavel por informar o id do pedido, o id do entregador e o status da entrega sendo emitido essas informações a cada dois seguundos e possi uma simulação de falha de rede de 10% de chance.

-stream alertas$: Resposavel por informar tipo (atraso, veiculo_parado, rota_desviada), o id do entreagdor, uma mensagem do sistema e a sereveridade (baixa, media, alta). Sendo emitida a informação no intervalo aleatório entre 3s e 8s.

7-  Ajustificativa para o operador escolhido na Tarefa 3.1 (por que combineLatest, withLatestFrom, ou outro?)

O combineLatest foi escolhido porque ele permite combinar múltiplos streams e emitir um novo valor sempre que qualquer um deles for atualizado, utilizando sempre os valores mais recentes de cada stream.

8-  Oquevocê tentou na Tarefa 3.2, mesmo que não tenha conseguido concluir

Inicialmente tentei resolver o problema utilizando apenas o operador filter() no stream de alertas para verificar quando a severidade fosse "alta".

Depois tentei combinar os dados de alertas$ e gps$ utilizando operadores de combinação de streams.

filter() para selecionar apenas alertas de severidade alta

withLatestFrom() para pegar a última informação de GPS

outro filter() para verificar se o entregadorId é o mesmo

9- madificuldade que você enfrentou e como resolveu (ou tentou resolver)

- Dificuladades que encontrei foi na Filtragens na tarefa 2 onde esbarrei em muitos erros.
- tive dificuladade em cria a combinações da streams na tarefa 3, onde fiquei meia perdida
- Também enfrentei alguns problemas com múltiplos subscribe(), o que fazia com que os streams fossem executados várias vezes e gerassem resultados duplicados. Para resolver isso, reorganizei o código deixando apenas um subscribe() por stream e utilizando takeUntil() para controlar o ciclo de vida dos observables.