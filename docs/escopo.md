# Nova aplicação VETEX

Escopo confirmado na entrevista, com a ressalva de que o replay deve oferecer um ano completo de acesso.

## Aplicações

- Criar o VETEX em repositório próprio, no diretório `vetex`.
- Reformular integralmente a landing page, com direção editorial acolhedora e materiais existentes da Dra. Hanna Bezerra.
- Remover rotas e recursos exclusivos do VETEX de `terreno-biologico`, preservando o curso, sua página, checkout, promessas e imagens compartilhadas.

## Oferta e programação

- Uma inscrição inclui os dois encontros ao vivo no Google Meet.
- 29/01/2027: 18h30 às 22h, horário de Brasília.
- 30/01/2027: 13h às 17h, horário de Brasília.
- Inscrição: R$180.
- Replay opcional, adicional à inscrição: R$180, hospedado na Kiwify, com um ano de acesso a partir da liberação do seu acesso.
- Convite para o grupo enviado por notificação no WhatsApp após a aprovação, usando o template `vetex_2027_welcome`. O template ainda precisa ser disponibilizado na Meta. O envio e as retentativas usam o fluxo existente de notificações, sem variáveis adicionais na API.
- Orientações de acesso compartilhadas pelo grupo de WhatsApp do evento. Não prometer matrícula automática na Kiwify.
- Manter interação com Hanna pelo chat, PDFs exclusivos e materiais apresentados nas aulas.
- Não transportar outros bônus antigos para a nova VETEX. Preservar as promessas existentes do curso Terreno Biológico.

## Desconto e bônus

- Enquanto houver menos de dez compradores com pagamento aprovado, cobrar R$130 pela inscrição.
- Replay comprado junto da inscrição com desconto também custa R$130; total de R$260. Sem desconto, total de R$360.
- Replay adicionado posteriormente custa R$180, mesmo para quem teve desconto na inscrição.
- Pagamento pendente ou Pix expirado não consome a contagem de compradores aprovados.
- Não criar reservas de desconto nem estornos para compensar diferenças de ordem.
- Cobranças já emitidas por R$130 mantêm seu valor, inclusive se outras compras completarem dez aprovações antes de serem pagas. Eventuais excessos serão resolvidos manualmente pelo responsável, conforme autorizado.
- Os cinco primeiros compradores distintos com pagamento aprovado recebem uma participação em uma reunião exclusiva da mentoria da Dra. Hanna Bezerra.
- Identificar compradores pelo CPF e evitar contagem duplicada ao adquirir replay posteriormente.

## Pagamento e isolamento

- Cobrança pelo Asaas, com Pix e cartão de crédito à vista, aproveitando as capacidades já existentes no bfdb-api.
- Nome, CPF, e-mail e WhatsApp no cadastro.
- Identificação própria para os pedidos VETEX e tratamento separado dos pagamentos de consultas.
- Webhooks devem ser autenticados e processados de forma idempotente.
- Não vincular pagamentos VETEX a consultas, assinaturas ou seus fluxos de confirmação.
- Verificar cobrança e aprovação, contagem de compradores, replay posterior e isolamento do webhook das consultas.

## Configuração operacional

O link do grupo fará parte do template aprovado no WhatsApp. As orientações do Meet e da Kiwify serão compartilhadas pelo grupo. A nova oferta não terá checkout pelo Kiwify.
