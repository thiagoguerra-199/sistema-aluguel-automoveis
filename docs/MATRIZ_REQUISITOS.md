# Matriz de requisitos

| ID | Requisito | Sprint | Implementação | Verificação | Situação |
| --- | --- | --- | --- | --- | --- |
| R01 | Aplicação web MVC com Node.js e MongoDB | 2 e 3 | app.js, routes, controllers, models e views | Abrir páginas e confirmar gravação com MongoDB | Seed executado e páginas conferidas; completar fluxo de ponta a ponta |
| R02 | Cadastro, login, sessão e perfis | 3 | controllers/autenticacao.js e middleware/acesso.js | Testar credenciais e rotas por perfil | Implementado no código |
| R03 | CRUD do cadastro de cliente | 2 e 3 | controllers/clientes.js e views/cliente-perfil.ejs | Criar, consultar, editar e excluir sem pedidos | Implementado no código |
| R04 | Máximo de três empregadores com rendimentos | 2 e 3 | models/Usuario.js e controllers/clientes.js | Enviar quatro vínculos e conferir rejeição no servidor | Implementado no código |
| R05 | CRUD de automóveis e proprietário identificado | 3 | controllers/automoveis.js e models/Automovel.js | Criar, editar, listar, excluir e testar tipo incompatível | Implementado no código |
| R06 | Cadastro e consulta de agentes | 3 | controllers/autenticacao.js e controllers/agentes.js | Criar empresa e banco e consultar lista | Implementado no código |
| R07 | Cliente mantém os próprios pedidos | 3 | controllers/pedidos.js | Testar status, período e pedido de outra conta | Implementado no código |
| R08 | Avaliação financeira e status | 3 | controllers/pedidos.js | Avaliar como aprovado/reprovado e conferir agente | Implementado no código |
| R09 | Pedido cancelado não pode ser aprovado/executado | 3 | controllers/pedidos.js | Tentar avaliar pedido cancelado pela rota | Implementado no código |
| R10 | Contrato vinculado a pedido e banco | 3 | controllers/contratos.js e models/ContratoCredito.js | Criar como banco e negar acesso à empresa | Implementado no código |
| R11 | UML e histórias de usuário | 1 a 3 | docs/sprint1, docs/sprint2, docs/sprint3 | Abrir fontes PlantUML e conferir diagramas finais | Arquivos entregues; atualizar durante as sprints |
| R12 | README no template do professor | 3 | README.md | Conferir seções do template oficial | Preenchido para este sistema |
| R13 | Repositório GitHub | Todas | Repositório remoto | Abrir o endereço e conferir os arquivos e commits | Publicado e conferido em https://github.com/thiagoguerra-199/sistema-aluguel-automoveis; cinco commits por etapa |

## Decisões

- Um único model Usuario representa contas de cliente e agente, diferenciadas por perfil. O login é único e os campos próprios ficam no mesmo documento.
- Vínculos e avaliação são documentos embutidos porque pertencem diretamente a um cliente ou pedido.
- O cadastro de agente fica aberto para demonstração acadêmica. Em sistema real, novas contas de agente precisariam de aprovação.
- O cliente edita pedidos em análise ou reprovados. Ao editar, o pedido volta a “Em análise” e perde a avaliação anterior.
- O sistema preserva o histórico e impede excluir clientes com pedidos/automóveis e agentes com automóveis, avaliações ou contratos.
- As pastas das sprints registram versões planejadas e finais nesta etapa; não representam commits antigos nem feedback inventado.
