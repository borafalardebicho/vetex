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

Além das configurações existentes de banco, Asaas e WhatsApp:

```dotenv
# Habilitar explicitamente quando a oferta puder receber pagamentos.
VETEX_SALES_ENABLED=false
# URL pública desta aplicação, usada no e-mail de confirmação.
VETEX_PUBLIC_URL=https://seu-dominio-vetex
# Habilitar SOMENTE após aprovação/publicação do template com o convite correto.
VETEX_WELCOME_TEMPLATE_READY=false
```

No frontend, configure `NEXT_PUBLIC_SITE_URL` para o mesmo domínio e `BFDB_API_URL` para o backend.

Aplicar a migration `20261223190000_vetex_orders` no banco do `bfdb-api` antes da publicação do backend. Ela cria tabelas próprias e não altera tabelas de pagamentos ou consultas. Execute o processo de migrations já adotado nesse projeto.

O endpoint autenticado existente `POST /webhook/asaas/charge` encaminha referências `VETEX_2027_` para o módulo próprio antes de qualquer consulta ou assinatura. Mantenha as notificações Asaas de criação, atualização, confirmação, recebimento, vencimento, exclusão e estorno habilitadas. Não é necessário criar outro webhook nem mudar o token existente.

## WhatsApp e acessos

- O template acordado é **`vetex_2027_welcome`**, idioma `pt_BR`.
- O convite do grupo deve estar no texto ou botão fixo do template. A integração atual não envia parâmetros variáveis; se o template aprovado exigir parâmetros, ajustar seu contrato antes de ativar.
- Cada comprador aprovado gera uma notificação persistida, uma única vez, com status `PROGRAMMED`. Pix pendente, expirado e compra adicional de replay não criam outro convite.
- Com `VETEX_WELCOME_TEMPLATE_READY=true`, um job de produção despacha até 50 pendências por minuto, reaproveitando a infraestrutura de WhatsApp. As falhas do provedor entram no fluxo de retentativas já existente.
- Para despachar a fila manualmente, usar `POST /admin/vetex/welcome/dispatch` com autenticação de administrador. A flag de ativação também vale nesse endpoint.
- Sem template pronto, as compras continuam registradas e os convites aguardam. A confirmação informa que o convite chegará pelo WhatsApp quando as orientações forem liberadas.
- Meet, PDFs, informações da reunião da mentoria e liberação manual do replay na Kiwify são comunicados pelo grupo. Configure **um ano completo a partir da liberação do acesso de cada comprador** na Kiwify.

A listagem protegida `GET /admin/vetex/buyers` informa posição, contato, pedidos, status, replay e identificador da notificação. Posições 1 a 5 recebem o bônus da mentoria. O link individual de confirmação da inscrição deve ser guardado pelo comprador e também é enviado por e-mail quando `VETEX_PUBLIC_URL` e o serviço de e-mail estiverem configurados.

## Regras de cobrança

- Inscrição R$180; replay opcional +R$180.
- Enquanto houver menos de dez compradores distintos com pagamento aprovado: inscrição R$130 e replay comprado junto +R$130.
- Replay comprado depois sempre R$180 e requer o link pessoal de uma inscrição aprovada e o mesmo CPF.
- Pix pendente/expirado não consome desconto. Uma cobrança emitida com desconto mantém seu valor. Compras simultâneas podem ultrapassar dez descontos, conforme aceito pelo responsável, sem reserva ou estorno automático.
- Ranking por primeira aprovação processada de cada CPF, com trava transacional no PostgreSQL. Eventos repetidos e pagamentos adicionais não avançam a posição. As posições históricas não são reatribuídas automaticamente após estornos.
- O preço é calculado no servidor. Mudança de lote exige nova confirmação do valor pelo comprador.
- Chaves de tentativa evitam criação duplicada ao repetir a mesma requisição. Se o Asaas demorar ou a conexão cair, o pedido é conciliado pela referência; uma nova cobrança não é criada automaticamente.
- Cartão à vista é pago na `invoiceUrl` do Asaas. Dados de cartão não passam por esta aplicação. Pix é mostrado com QR Code e Copia e Cola.

## Validação de backend

No `bfdb-api`, depois de aplicar o schema num banco isolado:

```sh
VETEX_TEST_DATABASE_URL=postgresql://... PAYMENT_TEST_DATABASE_URL=postgresql://... npx jest --runInBand src/modules/vetex src/modules/webhook/asaas-vetex-isolation.spec.ts src/modules/payment
```

Os testes de navegador usam respostas simuladas, e os testes de integração usam gateway simulado com PostgreSQL real. Nenhum deles cria cobranças reais ou envia notificações.

Referências do gateway: [cobranças no Asaas](https://docs.asaas.com/docs/guia-de-cobrancas), [cartão de crédito](https://docs.asaas.com/reference/criar-cobranca-com-cartao-de-credito), [QR Code Pix](https://docs.asaas.com/reference/obter-qr-code-para-pagamentos-via-pix).
