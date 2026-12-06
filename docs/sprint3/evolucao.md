# Sprint 3 — modelo final

Estes diagramas descrevem a estrutura implementada. A evolução foi registrada por versões de modelagem nesta etapa, sem atribuir datas ou feedbacks não fornecidos.

## Mudanças desde a referência inicial

- Pedido possui os status usados pela aplicação.
- Cliente e agente são perfis de Usuario e entram por sessão.
- Vínculos e avaliação são subdocumentos.
- Contrato de crédito possui coleção própria e referência única ao pedido.
- As rotas verificam o perfil no servidor.
- Editar pedido elegível apaga a avaliação antiga e o envia novamente para análise.
- Os fontes PlantUML são editáveis e devem acompanhar mudanças futuras do código.
