# VETEX 2027

Aplicação independente da imersão da Dra. Hanna Bezerra. Landing page, inscrição e acompanhamento de pagamento. Next.js 16, React 19 e TypeScript; cobranças e dados persistidos pelo módulo `vetex` do `bfdb-api`.

## Desenvolvimento

Requer Node.js 22.14 ou superior.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Aplicação: `http://localhost:3004`. Configure `BFDB_API_URL` com o endereço do `bfdb-api`. O navegador usa somente o proxy desta aplicação, sem receber credenciais do Asaas.

```sh
npm run build
npm run typecheck
npx playwright install chromium
npm run test:e2e
```

## Configuração no bfdb-api

A API reutiliza as configurações existentes de banco, Asaas, WhatsApp e e-mail. Os jobs de envio e vencimento são registrados com `NODE_ENV=production`; não há novas variáveis de ambiente para esta mudança.

No frontend, configure `NEXT_PUBLIC_SITE_URL=https://vetex.borafalardebicho.com` e `BFDB_API_URL` com o endereço do backend.

Aplicar as migrations `20261223190000_vetex_orders` e `20261223230000_vetex_pix_expiry` antes de publicar o backend. Os novos campos de prazo e lembrete pertencem somente ao pedido VETEX; cobranças antigas permanecem sem o novo prazo. A segunda migration também corrige o template de boas-vindas nas notificações VETEX ainda não aceitas pelo WhatsApp. Execute o processo de migrations já adotado nesse projeto.

O endpoint autenticado existente `POST /webhook/asaas/charge` encaminha referências `VETEX_2027_` para o módulo próprio antes de qualquer consulta ou assinatura. Mantenha as notificações Asaas de criação, atualização, confirmação, recebimento, vencimento, exclusão e estorno habilitadas. Não é necessário criar outro webhook nem mudar o token existente.

## WhatsApp e acessos

- O template acordado é **`vetex_2017_welcome`**, idioma `pt_BR`.
- O convite do grupo deve estar no texto ou botão fixo do template. A integração atual não envia parâmetros variáveis; se o template aprovado exigir parâmetros, ajustar seu contrato antes de ativar.
- Cada comprador aprovado gera uma notificação persistida, uma única vez, com status `PROGRAMMED`. Pix pendente, expirado e compra adicional de replay não criam outro convite.
- Um job de produção despacha até 50 boas-vindas pendentes por minuto, reaproveitando a infraestrutura de WhatsApp. As falhas do provedor entram no fluxo de retentativas já existente.
- Para despachar a fila manualmente, usar `POST /admin/vetex/welcome/dispatch` com autenticação de administrador; esse endpoint também permite retomar boas-vindas com falha definitiva.
- O template de boas-vindas foi confirmado como aprovado, sem variáveis. O lembrete usa `vetex_2027_pix`, com o UUID do pedido como único parâmetro do botão URL: `https://vetex.borafalardebicho.com/pix/{{1}}`.
- Meet, PDFs, informações da reunião da mentoria e liberação manual do replay na Kiwify são comunicados pelo grupo. Configure **um ano completo a partir da liberação do acesso de cada comprador** na Kiwify.

A listagem protegida `GET /admin/vetex/buyers` informa posição, contato, pedidos, status, replay e identificador da notificação. Posições 1 a 5 recebem o bônus da mentoria. O link individual de confirmação da inscrição deve ser guardado pelo comprador. O link público do PIX é separado e não expõe o token de acompanhamento nem dados pessoais.

## Regras de cobrança

- Inscrição R$180; replay opcional +R$180.
- Enquanto houver menos de dez compradores distintos com pagamento aprovado: inscrição R$130 e replay comprado junto +R$130.
- Replay comprado depois sempre R$180 e requer o link pessoal de uma inscrição aprovada e o mesmo CPF.
- Pix pendente/expirado não consome desconto. Uma cobrança emitida com desconto mantém seu valor. Compras simultâneas podem ultrapassar dez descontos, conforme aceito pelo responsável, sem reserva ou estorno automático.
- Ranking por primeira aprovação processada de cada CPF, com trava transacional no PostgreSQL. Eventos repetidos e pagamentos adicionais não avançam a posição. As posições históricas não são reatribuídas automaticamente após estornos.
- O preço é calculado no servidor. Mudança de lote exige nova confirmação do valor pelo comprador.
- Chaves de tentativa evitam criação duplicada ao repetir a mesma requisição. Se o Asaas demorar ou a conexão cair, o pedido é conciliado pela referência; uma nova cobrança não é criada automaticamente.
- Novos PIX VETEX têm validade de 30 minutos. A partir dos 15 minutos, se ainda pendentes, recebem um lembrete por WhatsApp com acesso ao mesmo QR. As retentativas usam o mesmo registro, até três tentativas e somente antes de vencer; entrega incerta exige conciliação manual.
- A página `/pix/id` mostra o PIX existente, a confirmação se pago ou o vencimento com opção de voltar à inscrição. O QR desaparece da página ao atingir o prazo. O cancelamento da cobrança pendente no Asaas ocorre no job por minuto e pode atrasar em caso de indisponibilidade. PIX de consultas e PIX VETEX antigos mantêm as condições anteriores.
- Cartão à vista é pago na `invoiceUrl` do Asaas. Dados de cartão não passam por esta aplicação. Pix é mostrado com QR Code e Copia e Cola.

## Validação de backend

No `bfdb-api`, depois de aplicar o schema num banco isolado:

```sh
PAYMENT_TEST_DATABASE_URL=postgresql://... npx jest --runInBand src/modules/vetex src/modules/webhook/asaas-vetex-isolation.spec.ts src/modules/payment
```

Os testes de navegador usam respostas simuladas, e os testes de integração usam gateway simulado com PostgreSQL real. Nenhum deles cria cobranças reais ou envia notificações.

Referências do gateway: [cobranças no Asaas](https://docs.asaas.com/docs/guia-de-cobrancas), [cartão de crédito](https://docs.asaas.com/reference/criar-cobranca-com-cartao-de-credito), [QR Code Pix](https://docs.asaas.com/reference/obter-qr-code-para-pagamentos-via-pix).
