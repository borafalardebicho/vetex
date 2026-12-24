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

Antes de operar: publicar frontend e backend, aplicar a migration, configurar URLs e habilitar as vendas. Após aprovar o template `vetex_2017_welcome` com o convite correto, habilitar seu despacho. A liberação do replay na Kiwify é manual, com um ano completo de acesso por comprador.

## Validade e lembrete PIX

Verificações em 23/12/2026:

- 79 testes de backend aprovados, incluindo pagamentos de consultas, isolamento do webhook, validade PIX VETEX, envio concorrente, recuperação da fila, limite de tentativas e tratamento de entrega incerta.
- PostgreSQL descartável com schema anterior aos campos PIX: migration `20261223230000_vetex_pix_expiry` aplicada com sucesso. Nenhuma alteração no banco de produção.
- 14 testes de navegador aprovados em desktop e celular: link público com QR existente, confirmação, vencimento e ocultação do código no prazo mesmo com falha de consulta, além dos fluxos anteriores de inscrição e replay.
- Build de produção de frontend e backend aprovados; TypeScript de produção e ESLint dos arquivos de backend envolvidos aprovados.
- Asaas, WhatsApp e e-mail simulados: sem cobranças nem mensagens reais.

Para publicar esta mudança, aplicar a nova migration antes do backend, publicar o frontend e manter o processo de produção executando os jobs por minuto. O botão URL aprovado de `vetex_2027_pix` precisa ter a base `https://vetex.borafalardebicho.com/pix/` seguida da variável. O identificador enviado é o UUID do pedido VETEX.
