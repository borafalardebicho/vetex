# Validação da implementação

## Revisão de conteúdo, depoimentos e paleta

Verificações da revisão em 23/12/2026:

- Build de produção e TypeScript aprovados.
- Os oito testes de navegador existentes passaram em desktop e celular, incluindo inscrição, Pix, confirmação, replay posterior e mudança de lote, com a API simulada.
- Verificação adicional em 1440, 390 e 360 pixels: quatro prints carregados, abertura individual dos depoimentos, fechamento por Escape e botão, restauração de foco e ausência de rolagem horizontal.
- Revisão visual das capturas da landing e dos depoimentos em desktop e celular; prints exibidos integralmente, sem recorte.
- Escopo visual e editorial confirmado em `docs/escopo.md`. Glossário existente continua aplicável; a revisão não exige novo ADR.

## Implementação inicial

Verificações realizadas em 23/12/2026:

- Build de produção e TypeScript da nova aplicação: aprovados.
- Build de produção do Terreno Biológico após remover rotas VETEX: aprovado. Página inicial, layout, preços, checkout e imagens usadas pelo curso sem alterações.
- Build do bfdb-api: aprovado, usando limite de heap de 8 GB.
- ESLint dos novos módulos de backend e teste de isolamento: aprovado.
- 69 testes de backend aprovados, incluindo consultas, Asaas, VETEX e notificações de WhatsApp.
- Oito testes de navegador aprovados em desktop e celular: inscrição com replay, Pix, confirmação, bônus, replay posterior, cartão e mudança de lote.
- Concorrência e repetição de aprovação verificadas em PostgreSQL real isolado: posições únicas, apenas cinco bônus de mentoria e apenas um convite por comprador.
- Migration SQL nova aplicada diretamente em banco vazio isolado; schema restante criado para os testes sem acessar o banco de produção.
- Capturas de apresentação em `preview-desktop.png` e `preview-mobile.png`, com oferta inicial simulada. Elas não representam vendas habilitadas.

Os gateways de cobrança, e-mail e WhatsApp foram simulados nos testes. Não houve teste de cobrança real ou envio real de mensagens.

O histórico anterior de migrations do bfdb-api falha ao reconstruir um banco completamente vazio em `20260101000000_add_observations_to_models`, por ausência de `PrescriptionModel`. Essa limitação preexistente não foi alterada; a migration nova do VETEX foi verificada independentemente.

Antes de operar: publicar frontend e backend, aplicar a migration, configurar URLs e habilitar as vendas. Após aprovar o template `vetex_2027_welcome` com o convite correto, habilitar seu despacho. A liberação do replay na Kiwify é manual, com um ano completo de acesso por comprador.
