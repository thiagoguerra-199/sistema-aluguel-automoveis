# Aluguel de Automóveis

Aplicação web acadêmica para cadastrar clientes, automóveis e pedidos de aluguel, acompanhar o status e registrar avaliações financeiras.

## 🚧 Status do projeto

Protótipo em Node.js, Express e MongoDB. O seed foi executado com sucesso no computador do projeto. A aplicação ainda precisa ser iniciada e demonstrada no computador da apresentação. Repositório público: [sistema-aluguel-automoveis](https://github.com/thiagoguerra-199/sistema-aluguel-automoveis). O repositório reúne o código, os diagramas e os registros das três sprints.

## 📚 Índice

- [Links úteis](#-links-úteis)
- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades principais](#-funcionalidades-principais)
- [Tecnologias utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e execução](#-instalação-e-execução)
- [Deploy](#-deploy)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

## 🔗 Links úteis

- Sistema local: [http://localhost:3000](http://localhost:3000), depois de iniciar o servidor.
- Modelos e documentos: pasta `docs/`.
- Template de README indicado pelo professor: [template_README.md](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md).
- Repositório remoto: [GitHub](https://github.com/thiagoguerra-199/sistema-aluguel-automoveis).

## 📝 Sobre o projeto

O Aluguel de Automóveis permite que um cliente escolha um automóvel, peça um período de aluguel e acompanhe a análise. Um agente de empresa ou banco pode aprovar ou reprovar o pedido e informar uma justificativa. Um agente do tipo banco também pode registrar um contrato de crédito.

## ✨ Funcionalidades principais

### Cliente

- Criar conta e manter os próprios dados.
- Registrar até três empregadores e rendimentos.
- Consultar automóveis.
- Criar, consultar, editar e cancelar os próprios pedidos.
- Acompanhar o status e a avaliação.

### Agente

- Criar conta como empresa ou banco.
- Consultar agentes cadastrados e alterar os próprios dados.
- Cadastrar, consultar, editar e excluir automóveis.
- Consultar pedidos e registrar avaliação com parecer e justificativa.
- Confirmar a execução de pedidos aprovados.

### Banco

- Criar, consultar, editar e excluir contratos de crédito.
- Associar cada contrato a um pedido e ao agente banco.

### Regras do sistema

- Cada cliente só acessa e altera os próprios pedidos.
- Pedido cancelado não pode ser aprovado nem colocado em execução.
- Só agentes avaliam pedidos; a avaliação guarda o agente e a data.
- Cada pedido pode ter no máximo um contrato de crédito.
- Automóveis têm um proprietário cadastrado como cliente, empresa ou banco.
- Exclusões que apagariam o histórico associado são bloqueadas.

### Limitações conhecidas

- O cadastro de agentes está aberto para a demonstração acadêmica.
- Não há cálculo de preço, pagamento, checagem de conflito de datas, assinatura digital ou envio de e-mail.
- Agentes alteram apenas o próprio cadastro.
- As sessões ficam em memória e terminam quando o servidor é encerrado.
- A aplicação web não tem hospedagem pública; o repositório do código está público no GitHub. A apresentação deve ser feita localmente, com MongoDB configurado.

## 🛠 Tecnologias utilizadas

### Front-end

- HTML, CSS básico e JavaScript para mostrar os campos do perfil escolhido.
- EJS para montar as páginas no servidor.

### Back-end

- Node.js.
- Express.
- Mongoose.
- MongoDB.
- `express-session` para manter o login.
- `bcryptjs` para guardar senha em formato de hash.
- `dotenv` para ler configurações locais.

## 🏗 Arquitetura

O projeto usa MVC. As rotas recebem os endereços, os controllers aplicam as regras, os models representam os dados no MongoDB e as views EJS montam as páginas.

- `models/Usuario.js`: cliente e agente, incluindo vínculos e rendimentos.
- `models/Automovel.js`: dados do carro e referência ao proprietário.
- `models/Pedido.js`: período, status e avaliação.
- `models/ContratoCredito.js`: pedido, banco, valor, prazo e situação.

### Diagramas UML

Os arquivos PlantUML e os registros de evolução estão organizados por sprint em `docs/sprint1`, `docs/sprint2` e `docs/sprint3`. A Sprint 1 mostra o modelo inicial; a Sprint 2 acrescenta a divisão MVC e os componentes; a Sprint 3 acompanha as entidades e regras da aplicação.

## 🔧 Instalação e execução

### Pré-requisitos

- Node.js e npm.
- MongoDB local ou uma conexão MongoDB Atlas.

### Configuração

Na pasta do projeto, copie `.env.example` para `.env`. O arquivo de exemplo já contém a configuração local. Se usar outro banco, ajuste `MONGODB_URI` no `.env`. Não publique o arquivo `.env`.

### Instalar dependências

```powershell
npm install
```

### Popular dados de exemplo

Com o MongoDB iniciado, rode:

```powershell
npm run seed
```

O seed só cria exemplos quando o banco está vazio. As contas são `cliente@exemplo.test`, `empresa@exemplo.test` e `banco@exemplo.test`. A senha das três é `Teste1234`. Use essas contas apenas em banco local de demonstração.

### Iniciar o sistema

```powershell
npm start
```

Depois abra [http://localhost:3000](http://localhost:3000) no navegador do mesmo computador onde o servidor está rodando.

## ☁️ Deploy

O sistema não tem deploy. Para criar um endereço público é necessário publicar a aplicação e configurar um MongoDB acessível pelo servidor.

## 📂 Estrutura de pastas

```text
controllers/   Regras das páginas e ações
models/        Dados do MongoDB
middleware/    Verificação de login e perfil
routes/        Endereços da aplicação
views/         Páginas EJS
public/        CSS básico
docs/          Histórias, testes, roteiro e UML
app.js         Configuração e início do servidor
seed.js        Dados de demonstração
```

## 🎥 Demonstração

A demonstração deve mostrar o cadastro do cliente, a criação do pedido, a avaliação pelo agente e a consulta do status atualizado. Depois, entre como banco e mostre o contrato de crédito. As páginas principais foram conferidas; complete o roteiro de `docs/TESTES.md` no computador da apresentação.

## 🧪 Testes

O projeto não tem suíte automatizada nem comando `npm test`. Foram conferidas a sintaxe dos arquivos JavaScript, a renderização das views EJS, as principais rotas e permissões, e o fluxo de reprovação seguido de edição do pedido. A lista de testes pendentes está em [docs/TESTES.md](docs/TESTES.md); complete a demonstração de aprovação e execução no computador da apresentação.

## 📚 Documentações utilizadas

- [Template de README indicado pelo professor](https://github.com/joaopauloaramuni/desenvolvimento-e-integracao-de-aplicacoes-web/blob/main/TEMPLATES/template_README.md)
- [Express](https://expressjs.com/)
- [Mongoose](https://mongoosejs.com/docs/)
- [MongoDB](https://www.mongodb.com/docs/)
- [EJS](https://ejs.co/)
- [PlantUML](https://plantuml.com/)

## 👥 Autores

| Nome | GitHub |
| --- | --- |
| Thiago Guerra de Araujo | [thiagoguerra-199](https://github.com/thiagoguerra-199) |

## 🤝 Contribuição

Este é um projeto acadêmico. As alterações devem manter os diagramas, regras e código alinhados. Não inclua dados pessoais reais nem senhas no repositório.

## 🙏 Agradecimentos

Agradeço ao professor e à disciplina de DIAW pelas orientações de modelagem e desenvolvimento web.

## 📄 Licença

Projeto acadêmico sem licença de distribuição definida.

