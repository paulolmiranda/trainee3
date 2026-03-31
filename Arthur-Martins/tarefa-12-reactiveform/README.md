# Tarefa 12 - Reactive Forms

## Descrição

Este projeto consiste na evolução do formulário de cadastro fitness, originalmente desenvolvido com Template-Driven Forms, para a abordagem de Reactive Forms no Angular.

O objetivo foi refatorar a estrutura do formulário, centralizando o controle no TypeScript e implementando recursos mais robustos como FormArray e FormRecord.

## Tecnologias utilizadas

* Angular
* TypeScript
* HTML
* CSS

## Funcionalidades

* Migração completa para Reactive Forms
* Estrutura baseada em FormGroup
* Utilização de FormControl para controle individual dos campos
* Validações definidas no TypeScript
* Implementação de FormArray para campos multivalorados
* Implementação de FormRecord para estrutura dinâmica
* Feedback visual de erros
* Layout organizado e responsivo
* Controle de envio baseado na validade do formulário

## Estrutura do formulário

O formulário contém:

* Inputs de texto (nome)
* Input de email
* Inputs numéricos (idade, peso, altura)
* Select (nível de atividade, frequência)
* Radio buttons (objetivo)
* Checkboxes (tipos de treino - controlados via FormArray)
* Checkbox (restrições físicas)
* Textarea (observações)
* Campos adicionais dinâmicos (utilizando FormRecord)

## Validações

* Campos obrigatórios (required)
* Validação de email
* Validação de valor mínimo (idade)
* Controle de estado do formulário via form.valid
* Bloqueio do botão de envio enquanto o formulário for inválido

## Principais conceitos aplicados

### FormGroup

Responsável por agrupar todos os controles do formulário em uma única estrutura.

### FormControl

Representa cada campo individual do formulário.

### FormArray

Utilizado para controlar múltiplos valores dinâmicos, como os tipos de treino selecionados via checkbox.

### FormRecord

Utilizado para representar um conjunto dinâmico de campos, permitindo flexibilidade na estrutura do formulário.

## Como executar

1. Instalar dependências:
   npm install

2. Executar o projeto:
   ng serve

3. Acessar no navegador:
   http://localhost:4200

## Observações

* O projeto foi desenvolvido utilizando Standalone Components
* Foi realizada a migração de Template-Driven para Reactive Forms
* O controle do formulário está centralizado no TypeScript
* O envio do formulário exibe os dados no console

## Autor

Arthur Martins
