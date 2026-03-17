# Desafio RxJS - Monitoramento de Entregas

Esse projeto foi desenvolvido como parte do desafio de programação reativa usando RxJS. A ideia aqui foi simular um sistema de monitoramento de entregas em tempo real, com múltiplos fluxos acontecendo ao mesmo tempo.

Confesso que no começo foi meio confuso lidar com vários streams ao mesmo tempo, mas conforme fui implementando fui entendendo melhor como o RxJS funciona na prática.

## Como rodar o projeto

Primeiro instala as dependências:

npm install

Depois roda o projeto com:

node --loader ts-node/esm src/main.ts

Se der algum problema, pode tentar também:

npx ts-node src/main.ts

---

## O que está acontecendo no projeto

Basicamente existem três fluxos principais:

- GPS: simula a localização dos entregadores a cada segundo (com velocidade, latitude, etc)
- Pedidos: atualiza o status dos pedidos a cada 2 segundos
- Alertas: dispara eventos aleatórios (tipo atraso, veículo parado, etc)

A partir desses streams eu fui criando outros, aplicando filtros e transformações.

Por exemplo:
- Filtrar quando a velocidade passa de 60 km/h
- Contar quantos pedidos estão em cada status
- Pegar só alertas mais críticos
- Enriquecer o GPS com região (Norte/Sul)

---

## Sobre o painel do entregador

Pra juntar dados de GPS com pedidos, eu usei o combineLatest.

A ideia foi sempre pegar o último valor dos dois streams e cruzar pelo entregadorId. Não é a solução mais perfeita do mundo, mas funciona bem pro cenário e foi a que consegui implementar de forma mais clara.

---

## Sobre a parte de emergência (a mais difícil)

Aqui foi onde eu mais travei.

A regra era detectar quando:
- tem um alerta grave
- o entregador está acima de 60 km/h
- e isso acontece em até 5 segundos

Usei o withLatestFrom pra cruzar os dados e depois comparei os timestamps manualmente.

Não sei se é a melhor abordagem possível, mas foi a forma que consegui fazer funcionar e entender ao mesmo tempo.

---

## Tratamento de erro

No stream de pedidos eu simulei erros aleatórios (10% de chance).

Usei:
- retry(3) pra tentar novamente
- catchError pra não quebrar o fluxo

Quando dá erro, o sistema continua rodando normalmente, só emitindo um objeto de erro.

---

## Finalização dos streams

Usei um Subject com takeUntil pra encerrar tudo depois de 30 segundos.

Antes disso eu nem sabia muito bem como "parar" um Observable, então foi uma parte importante pra aprender.

---

## Operador customizado

Criei um operador chamado logComTimestamp.

Ele basicamente loga o valor com horário no console, mas sem interferir no fluxo.

Usei o tap pra isso.

---

## Dificuldade

A maior dificuldade foi entender como combinar os streams sem cair em subscribe dentro de subscribe.

Também apanhei um pouco com os erros de configuração do TypeScript e com import/export em ESM.

---

## Considerações finais

Foi um desafio bem mais complexo do que parecia no início, principalmente na parte de combinar streams e pensar de forma reativa.

Mas no final ajudou bastante a entender melhor como o RxJS funciona na prática.