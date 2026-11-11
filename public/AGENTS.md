# AGENTS.md

## Visão geral

O tema do nosso projeto é monitoramento de temperatura de gaiolas em biotérios, com o  foco em estudos pré clinicos focados em vacinas

## Tecnologias

HTML
CSS
JAVASCRIPT
MYSQL
VIRTUAL BOX

## Comandos

npm i
npm start
git add .
git commit -m 
git push

## Arquitetura

- Arquivos de rotas devem ser criados em: src/routes/
- Arquivos de controllers devem ser criados: src/controllers/
- Arquivos de models devem ser criados em src/models/
- Arquivos CSS devem ser criados em public/css/

## Padrões de desenvolvimento

- Utilizar LET COMO PADRÃO
- Utilizar nomes de variáveis e funções claros e descritivos.
- Manter o código organizado, legível e separado por responsabilidade.
- Manter a identidade visual do nosso projeto consistente entre as páginas.
- Garantir que as interfaces sejam utilizáveis em diferentes tamanhos de tela.
- Validar os dados informados pelos usuários.

## Cuidados e restrições

- Não modificar nada sem autorização ou sem eu ter pedido.
- Não alterar o banco de dados sem verificar o impacto das mudanças.
- Não inventar dados de sensores e apresentá-los como leituras reais.
- Quando utilizar dados simulados, identificá-los claramente.
- Informar sempre quais arquivos e o que que foi alterado.


## Regra geral: 
Todas as alterações devem respeitar o objetivo do projeto: monitorar a temperatura das gaiolas de ratos utilizados em estudos pré-clínicos de vacinas. O nosso projeto deve coletar e armazenar as temperaturas no MySQL, apresentá-las no dashboard e alertar quando estiverem fora da faixa de referência de 20 °C a 26 °C.
