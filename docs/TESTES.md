# Testes manuais

Este documento separa as verificações já feitas dos casos que ainda precisam ser demonstrados no computador da apresentação.

## Verificações já realizadas

- Instalação das dependências e execução do seed no computador do projeto.
- Conferência de sintaxe dos arquivos JavaScript e renderização das views EJS.
- Abertura das principais rotas de cliente, agente e banco.
- Bloqueio de acesso a contratos para cliente e agente empresa.
- Fluxo de reprovação de um pedido e edição pelo cliente, com retorno do pedido para "Em análise" e remoção da avaliação anterior.
- Restauração do pedido de demonstração para "Em análise".

## Casos ainda pendentes

## Login e perfis

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| 1 | Abrir `/pedidos` sem login | Vai para a página de login. |
| 2 | Entrar com senha incorreta | Mostra uma mensagem de erro. |
| 3 | Criar conta cliente e entrar | A conta cliente abre suas páginas. |
| 4 | Criar agente empresa e agente banco | Cada perfil tem suas páginas. |
| 5 | Cliente ou agente empresa abrir `/contratos` | Acesso bloqueado. |

## Cliente e automóveis

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| 6 | Atualizar dados do cliente | Dados ficam salvos no MongoDB. |
| 7 | Salvar até três vínculos | Empregador fica associado ao rendimento. |
| 8 | Enviar quatro vínculos | Controller rejeita a alteração. |
| 9 | Cadastrar, editar, consultar e excluir automóvel | CRUD funciona; proprietário fica identificado. |
| 10 | Excluir automóvel que tem pedido | Exclusão é bloqueada. |

## Pedidos e avaliação

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| 11 | Cliente criar pedido com período válido | Pedido começa em "Em análise". |
| 12 | Cliente abrir pedido de outra pessoa pela URL | Pedido não é exibido. |
| 13 | Cliente editar pedido em análise ou reprovado | Pedido volta para análise e avaliação anterior é removida. |
| 14 | Cliente cancelar pedido | Pedido continua no histórico como cancelado. |
| 15 | Agente avaliar pedido pendente | Parecer, data, justificativa e agente ficam registrados. |
| 16 | Tentar avaliar pedido cancelado | Alteração é recusada. |
| 17 | Confirmar execução de pedido aprovado | Status muda para "Contrato em execução". |
| 18 | Tentar executar pedido não aprovado | Alteração é recusada. |

## Contrato de crédito

| Caso | Ação | Resultado esperado |
| --- | --- | --- |
| 19 | Banco criar contrato para pedido aprovado | Contrato fica associado ao pedido e ao banco. |
| 20 | Tentar segundo contrato para o mesmo pedido | Duplicidade é recusada. |
| 21 | Banco editar ou excluir contrato | Só o banco responsável altera o próprio contrato. |
| 22 | Cliente ou agente empresa tentar criar contrato | Acesso é bloqueado. |

## Conferências finais

- Reinicie o servidor e veja se os dados permanecem no MongoDB.
- Confira a página no computador e no celular.
- Abra os diagramas PlantUML e confira se renderizam.
- Confira erros no terminal e no navegador.


