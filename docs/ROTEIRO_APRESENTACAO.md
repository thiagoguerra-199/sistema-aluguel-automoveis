# Roteiro simples para apresentação

## Fala de abertura

"Meu projeto se chama Aluguel de Automóveis. Ele organiza pedidos de aluguel de automóveis. O cliente faz o cadastro, escolhe um automóvel, informa o período e acompanha o pedido. O agente analisa e aprova ou reprova. O agente do tipo banco também pode registrar um contrato de crédito."

## Explicação do código

"Usei Node.js, Express, MongoDB e EJS. Organizei em MVC: as rotas recebem os endereços, os controllers fazem as regras, os models guardam e consultam os dados e as views mostram as páginas."

Exemplo: "Quando o cliente cria um pedido, a rota chama o controller. O controller pega o ID do cliente que está conectado, confere o automóvel e as datas, grava o pedido pelo model e mostra o status na página."

## Demonstração

Antes, inicie o MongoDB, configure `.env`, instale as dependências e rode `npm run seed` em um banco de demonstração vazio. Depois rode `npm start`.

1. Entre como `cliente@exemplo.test`, senha `Teste1234`.
2. Mostre o cadastro do cliente e os três espaços de empregador e rendimento.
3. Crie um pedido e mostre o status "Em análise".
4. Saia e entre como `empresa@exemplo.test`, senha `Teste1234`.
5. Aprove ou reprove o pedido e escreva a justificativa.
6. Entre novamente como cliente e mostre o status atualizado.
7. Entre como `banco@exemplo.test`, senha `Teste1234`, e mostre a área de crédito.
8. Compare os diagramas da Sprint 1 e da Sprint 3.

Só apresente a demonstração como funcionamento confirmado depois de rodar esses passos no seu computador.

## Perguntas e respostas

**O que é MVC?**

"É uma divisão do programa em dados, páginas e regras. Aqui são models, views e controllers."

**Como o cliente só acessa os próprios pedidos?**

"O controller filtra os pedidos pelo ID que está na sessão do cliente."

**Como o sistema registra quem avaliou?**

"O controller usa o ID do agente conectado e guarda esse ID, a data, o parecer e a justificativa no pedido."

**Como as senhas ficam protegidas?**

"O bcryptjs guarda um hash da senha. O sistema compara a senha digitada com o hash quando a pessoa entra."

**Como funciona o limite de três vínculos?**

"O formulário mostra três espaços e o controller não aceita mais de três vínculos. O model também valida esse limite."

**Quem pode registrar contrato de crédito?**

"Só o perfil de agente do tipo banco. A rota confere esse tipo antes de abrir a função."

**O que falta?**

"Ainda não há pagamento, preço do aluguel nem verificação de disponibilidade por conflito de datas. Essas limitações estão no README. A execução com banco e navegador precisa ser confirmada localmente."

**O que é GitHub?**

"Git registra as versões do código. O GitHub hospeda o repositório público do projeto: https://github.com/thiagoguerra-199/sistema-aluguel-automoveis."

## Como responder se não lembrar

Responda com sinceridade e indique onde verificaria: a rota em `routes/index.js`, a regra no controller, os campos no model ou a página em `views/`.
