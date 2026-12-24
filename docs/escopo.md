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
- Convite para o grupo enviado por notificação no WhatsApp após a aprovação, usando o template `vetex_2017_welcome`. O template foi confirmado como aprovado, sem variáveis.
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

## Revisão de conteúdo e identidade visual

Alterações confirmadas em 23/12/2026:

- Atualizar a descrição inicial para “Dois encontros que podem mudar a forma como você enxerga, conduz e transforma a vida dos seus pacientes.”
- Substituir o texto da experiência pela nova abordagem integrativa e individualizada, usando “Um raciocínio mais humano e refinado” como título. O corpo começa com “A saúde não se resume à ausência de sintomas. E o cuidado não precisa se limitar a silenciá-los.”, seguido dos parágrafos sobre os dois encontros e o desenvolvimento do raciocínio.
- Aplicar o bordô escuro `#631C27`, correspondente a `hsl(351 56% 25%)` da página Bora Falar de Bicho, à landing page, inscrição e confirmação, com fundos e detalhes em tons complementares.
- Exibir os quatro prints fornecidos de edições anteriores depois da professora e antes do bônus/oferta, preservando o conteúdo integral e permitindo ampliação.
- Contextualizar os relatos como experiências de edições anteriores e explicitar o replay opcional com um ano de acesso nesta edição, pois um depoimento pede acesso vitalício.
- Exibir a imagem da professora inteira e proporcional, com a legenda abaixo, sem ampliação ou deslocamento que corte a foto.

## Validade e recuperação do PIX

- Somente novos PIX VETEX valem 30 minutos; PIX de consultas e cobranças existentes são preservados.
- Lembrete `vetex_2027_pix` a partir dos 15 minutos, somente se pendente e antes de vencer, com UUID do pedido no botão URL.
- `/pix/id` mostra o mesmo QR já gerado, ou a confirmação se pago, ou o vencimento com retorno à inscrição.
- Boas-vindas aprovadas usam `vetex_2017_welcome`, sem variáveis.
- Remover “Uma participação por pessoa. Detalhes compartilhados no grupo do evento.” da landing.
- O cancelamento no Asaas é processado a cada minuto, pois a cobrança dinâmica atual não permite definir validade de 30 minutos diretamente no provedor.
