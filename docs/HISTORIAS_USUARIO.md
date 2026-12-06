# Histórias de usuário

## Cliente

| ID | História | Critério de aceitação |
| --- | --- | --- |
| HU01 | Como visitante, quero criar uma conta de cliente para usar o sistema. | E-mail e CPF únicos; senha guardada com hash. |
| HU02 | Como usuário, quero entrar e sair da minha conta. | Páginas privadas exigem sessão ativa. |
| HU03 | Como cliente, quero consultar e atualizar meus dados. | O cliente altera somente o próprio cadastro. |
| HU04 | Como cliente, quero registrar empregadores e rendimentos. | Empregador fica associado ao rendimento; são aceitos até três vínculos. |
| HU05 | Como cliente, quero consultar automóveis cadastrados. | A lista mostra os dados necessários para escolher um veículo. |
| HU06 | Como cliente, quero criar um pedido com automóvel e período. | O pedido é associado à conta conectada e começa “Em análise”. |
| HU07 | Como cliente, quero acompanhar meus pedidos. | A lista exibe apenas os pedidos da conta e o status atualizado. |
| HU08 | Como cliente, quero editar pedido em análise ou reprovado. | A edição retorna o pedido à análise e remove a avaliação anterior. |
| HU09 | Como cliente, quero cancelar pedido. | O registro permanece no histórico e não pode ser aprovado depois. |
| HU10 | Como cliente, quero excluir meu cadastro quando não houver histórico. | A exclusão é bloqueada se houver pedidos associados. |

## Agente

| ID | História | Critério de aceitação |
| --- | --- | --- |
| HU11 | Como agente, quero me cadastrar e entrar no sistema. | O perfil identifica empresa ou banco; senha guardada com hash. |
| HU12 | Como agente, quero consultar e atualizar meu cadastro. | Cada agente altera somente os próprios dados. |
| HU13 | Como agente, quero consultar e manter automóveis. | O proprietário deve ser uma conta existente e compatível com o tipo. |
| HU14 | Como agente, quero consultar pedidos para análise. | O agente vê pedidos e dados necessários para avaliá-los. |
| HU15 | Como agente, quero aprovar ou reprovar pedidos com justificativa. | A avaliação registra agente, data, parecer e justificativa e atualiza o status. |
| HU16 | Como agente, quero confirmar a execução de pedido aprovado. | Somente pedido aprovado pode passar para execução. |
| HU17 | Como agente do tipo banco, quero registrar contratos de crédito. | Somente banco concede crédito; há no máximo um contrato por pedido. |
| HU18 | Como agente, quero consultar os agentes cadastrados. | A lista mostra dados cadastrais; a edição permanece restrita à própria conta. |
