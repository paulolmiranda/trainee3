# Tarefa 11 - Template Driven Forms

## Descrição

Este projeto consiste na implementação de um formulário utilizando Template-Driven Forms no Angular.

O formulário tem como tema cadastro fitness, permitindo coletar informações do usuário como dados pessoais, objetivos e preferências de treino.

## Tecnologias utilizadas

* Angular
* TypeScript
* HTML
* CSS

## Funcionalidades

* Formulário com mais de 10 campos
* Utilização de ngModel para binding de dados
* Validação de campos obrigatórios
* Validação de email e valores numéricos
* Feedback visual de erros
* Organização de layout com CSS
* Controle de envio com base na validade do formulário

## Estrutura do formulário

O formulário contém:

* Inputs de texto (nome)
* Input de email
* Inputs numéricos (idade, peso, altura)
* Select (nível de atividade, frequência)
* Radio buttons (objetivo)
* Checkboxes (tipos de treino e restrições)
* Textarea (observações)

## Validações

* Campos obrigatórios (required)
* Validação de email
* Validação de valor mínimo (idade)
* Bloqueio do botão de envio enquanto o formulário for inválido

## Como executar

1. Instalar dependências:
   npm install

2. Executar o projeto:
   ng serve

3. Acessar no navegador:
   http://localhost:4200

## Observações

* O projeto foi desenvolvido utilizando Standalone Components
* Não foi utilizado Reactive Forms, conforme orientação da atividade
* O envio do formulário exibe os dados no console

## Autor

Arthur Martins
