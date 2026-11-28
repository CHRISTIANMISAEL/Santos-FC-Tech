# AGENTS.md

## 1. Visão geral
O projeto consiste no desenvolvimento de um site dedicado ao **Santos Futebol Clube**, com o tema "Santos FC — Uma paixão de geração em geração".

O objetivo é valorizar a história do clube, fortalecer a conexão com os torcedores e oferecer uma experiência digital organizada, intuitiva e acessível.

## 2. Tecnologias utilizadas
- HTML
- CSS
- JavaScript
- Node.js
- MySQL
- VirtualBox
- Máquina virtual Linux para integração e execução do ambiente.

## 3. Arquitetura do projeto
Respeitar a estrutura existente:
- `src/routes/` — rotas da aplicação.
- `src/controllers/` — lógica de controle.
- `src/models/` — comunicação e manipulação dos dados.
- `public/css/` — arquivos de estilização.

Antes de criar arquivos, verificar se já existe alguma implementação relacionada.

## 4. Comandos
Instalação e execução:
```bash
npm i
npm start
```

Git:
```bash
git add .
git commit -m "mensagem"
git push
```

Não executar comandos destrutivos sem autorização.

## 5. Funcionalidades previstas
O sistema deve contemplar:
- História do Santos FC.
- Principais títulos e conquistas.
- Jogadores históricos.
- Seção Torcida, permitindo escolher uma torcida.
- Cadastro e login de usuários.
- Escolha de plano para acesso às informações especiais.
- Dashboard com informações do sistema.

Não criar funcionalidades além das documentadas ou solicitadas.

## 6. Regras de negócio
- Cada usuário deverá realizar cadastro para acessar funcionalidades que exigem autenticação.
- Somente usuários cadastrados e com plano escolhido poderão acessar informações especiais.
- Cada usuário poderá escolher apenas uma torcida por vez.
- Cada usuário poderá visualizar somente os dados vinculados à própria conta.
- As informações históricas devem estar relacionadas à trajetória do Santos FC.

## 7. Padrões de desenvolvimento
- Utilizar `let` como padrão.
- Utilizar nomes claros e descritivos para variáveis e funções.
- Manter o código organizado e separado por responsabilidade.
- Reutilizar implementações existentes quando apropriado.
- Evitar duplicação de código.
- Validar os dados informados pelos usuários.
- Preservar a identidade visual alvinegra (preto e branco).
- Garantir responsividade nas páginas.
- Não adicionar tecnologias ou bibliotecas sem autorização.

## 8. Cuidados e restrições
- Nunca modificar arquivos sem autorização explícita.
- Não criar, remover ou substituir funcionalidades por iniciativa própria.
- Não apagar códigos existentes.
- Não alterar o banco de dados sem analisar os impactos e obter autorização.
- Não modificar configurações do Linux, MySQL ou Node.js sem autorização.
- Não inventar informações históricas, títulos, datas ou jogadores.
- Utilizar informações confiáveis e diferenciar fatos de relatos contestados.
- Não presumir que funcionalidades estão implementadas apenas porque aparecem na documentação.

## 9. Procedimento obrigatório
Antes de qualquer alteração:
 Analisar os arquivos envolvidos.
 Entender como o código atual funciona.
 Identificar dependências e funcionalidades existentes.
 Explicar o que precisa ser alterado e por quê.
 Informar quais arquivos serão modificados.
 Aguardar autorização explícita.

Após a autorização:
- Modificar somente o que foi solicitado.
- Preservar as funcionalidades existentes.
- Informar todos os arquivos modificados.
- Explicar o que foi realizado.

## 10. Regra principal
A IA deve atuar como assistente de desenvolvimento, ajudando a analisar, explicar e solucionar problemas.

Nunca tomar decisões que modifiquem o projeto sem autorização.

O desenvolvimento deve respeitar a documentação, as regras de negócio, a arquitetura existente, a identidade visual do Santos FC e as decisões do responsável pelo projeto.