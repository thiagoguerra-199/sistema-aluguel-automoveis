# Checklist do enunciado

## Tecnologias e arquitetura

- [x] Aplicação web em Node.js e Express.
- [x] Organização MVC em models, views, controllers e rotas.
- [x] Persistência configurada em MongoDB com Mongoose.
- [x] README preenchido com as seções do template indicado.
- [x] Diagramas UML organizados por sprint.
- [x] Código publicado no repositório GitHub: https://github.com/thiagoguerra-199/sistema-aluguel-automoveis.

## Perfis e cadastro

- [x] Cadastro e login de cliente e agente.
- [x] Perfil de agente empresa ou banco.
- [x] Cadastro de cliente com nome, CPF, RG, endereço e profissão.
- [x] Cliente pode consultar, editar e excluir o próprio cadastro.
- [x] Cliente pode cadastrar até três empregadores e rendimentos.
- [x] Cadastro de agente com nome, CNPJ, endereço e tipo.
- [x] Agente pode consultar a lista e manter o próprio cadastro.

## Automóveis e pedidos

- [x] CRUD de automóveis.
- [x] Automóvel registra marca, modelo, ano, placa, matrícula e proprietário.
- [x] Proprietário pode ser cliente, empresa ou banco.
- [x] Cliente cria, consulta, edita e cancela apenas os próprios pedidos.
- [x] Pedido guarda cliente, automóvel, período, data, status e avaliação quando existe.
- [x] Cliente consulta o histórico e o status atualizado.

## Análise e crédito

- [x] Apenas agente pode aprovar ou reprovar pedido.
- [x] Avaliação guarda agente, data, parecer e justificativa.
- [x] Pedido cancelado não pode ser avaliado nem colocado em execução.
- [x] Pedido aprovado pode ser confirmado para execução.
- [x] Agente banco pode criar, consultar, editar e excluir contrato de crédito.
- [x] Contrato fica ligado a um pedido e a um agente do tipo banco.
- [x] Há no máximo um contrato por pedido.

## Sprints e entrega

- [x] Sprint 1: casos de uso, histórias, classes e pacotes.
- [x] Sprint 2: componentes, MVC, CRUD de clientes e persistência modelada.
- [x] Sprint 3: diagramas alinhados às funções do código.
- [x] README inclui instalação, tecnologias, exemplos e limitações.
- [x] Dados fictícios e instruções de seed incluídos.
- [x] Roteiro para apresentação incluído em `docs/ROTEIRO_APRESENTACAO.md`.
- [ ] Completar o roteiro manual de fluxos com MongoDB no computador da apresentação, incluindo aprovação e execução.
- [ ] Conferir visualmente os diagramas PlantUML.
- [x] Repositório GitHub público criado: https://github.com/thiagoguerra-199/sistema-aluguel-automoveis.

## Conferências realizadas

- [x] Dependências instaladas no computador do projeto.
- [x] Seed executado com sucesso no MongoDB configurado pelo usuário.
- [x] Sintaxe dos arquivos JavaScript conferida.
- [x] Views EJS renderizadas e principais rotas verificadas.
- [x] Acesso por perfil verificado; cliente e agente empresa não acessam contratos.
- [x] Fluxo de reprovação e edição verificado; o pedido voltou para "Em análise".
- [ ] Executar todos os casos de `docs/TESTES.md` no computador da apresentação.
- [ ] Conferir visualmente os diagramas PlantUML.
- [ ] Conferir os cinco commits publicados: Modelagem, Revisão, Implementação, Atualização e Finalização.
- [ ] Gerar o ZIP final depois de atualizar e conferir os documentos.

As caixas de funcionalidade indicam implementação no código. As caixas de execução são marcadas somente após a demonstração do fluxo correspondente.
