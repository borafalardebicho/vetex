import { test, expect } from '@playwright/test';

const token = '35f7e700-805d-4236-b4d9-87dbf09c1010';
const offer = {
  available: true,
  entryCents: 13000,
  replayCents: 13000,
  laterReplayCents: 18000,
  discounted: true,
  mentoringAvailable: true,
};
const pending = {
  token,
  kind: 'ENTRY',
  status: 'PENDING',
  paid: false,
  amountCents: 26000,
  includesReplay: true,
  hasReplay: false,
  billingType: 'PIX',
  invoiceUrl: 'https://www.asaas.com/i/vetex-test',
  pix: {
    encodedImage:
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==',
    payload: 'PIX-VETEX-TEST',
    expirationDate: '2027-01-29T23:59:00-03:00',
  },
  mentoring: false,
  whatsappWelcomeStatus: null,
  canAddReplay: false,
};

test.beforeEach(async ({ page }) => {
  await page.route('**/api/vetex/offer', (route) =>
    route.fulfill({ json: offer }),
  );
});

test('landing shows the two dates and a working initial offer without horizontal overflow', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'O próximo passo',
  );
  await expect(
    page.getByText('R$50 de desconto no lote inicial'),
  ).toBeVisible();
  await expect(page.locator('.schedule')).toContainText('18h30 — 22h');
  await expect(page.locator('.schedule')).toContainText('13h — 17h');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole('link', { name: 'Quero participar da imersão' }).click();
  await expect(page.getByLabel('Nome completo')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test('submits the discounted bundle and shows WhatsApp delivery instructions and mentoring only after approval', async ({
  page,
}) => {
  let approved = false;
  let payload: Record<string, unknown> = {};
  await page.route('**/api/vetex/checkout', async (route) => {
    payload = route.request().postDataJSON() as Record<string, unknown>;
    await route.fulfill({ json: { token } });
  });
  await page.route(`**/api/vetex/orders/${token}`, (route) =>
    route.fulfill({
      json: approved
        ? {
            ...pending,
            status: 'RECEIVED',
            paid: true,
            hasReplay: true,
            mentoring: true,
            whatsappWelcomeStatus: 'PROGRAMMED',
            pix: null,
          }
        : pending,
    }),
  );
  await page.goto('/inscricao');
  await page.getByLabel('Nome completo').fill('Comprador Teste');
  await page.getByLabel('CPF', { exact: true }).fill('52998224725');
  await page.getByLabel('E-mail').fill('comprador@example.com');
  await page.getByLabel('WhatsApp com DDD').fill('11999999999');
  await page.getByRole('checkbox').check();
  await expect(page.locator('.checkout-total')).toContainText('260');
  await page.getByRole('button', { name: 'Gerar Pix' }).click();
  await expect(page).toHaveURL(`/inscricao/${token}`);
  expect(payload.includesReplay).toBe(true);
  expect(payload.expectedAmountCents).toBe(26000);
  expect(payload.billingType).toBe('PIX');
  expect(payload.requestKey).toMatch(/^[a-f0-9-]{36}$/);
  await expect(page.getByText('PIX-VETEX-TEST', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Entrar no grupo do evento' }),
  ).toHaveCount(0);
  approved = true;
  await page.getByRole('button', { name: 'Já paguei' }).click();
  await expect(
    page.getByText(
      'Você receberá o convite para o grupo do evento pelo WhatsApp cadastrado',
      { exact: false },
    ),
  ).toBeVisible();
  await expect(page.getByText('Você está entre os 5 primeiros!')).toBeVisible();
  await expect(
    page.getByText('Replay na Kiwify com 1 ano de acesso'),
  ).toBeVisible();
});

test('later replay costs 180 and can use card without receiving card data in this app', async ({
  page,
}) => {
  await page.route(`**/api/vetex/orders/${token}`, (route) =>
    route.fulfill({
      json: {
        ...pending,
        includesReplay: false,
        paid: true,
        status: 'CONFIRMED',
        canAddReplay: true,
        pix: null,
      },
    }),
  );
  await page.goto(`/inscricao?replay=${token}`);
  await expect(
    page.getByRole('heading', { name: 'Adicione seu replay' }),
  ).toBeVisible();
  await expect(page.locator('.checkout-total')).toContainText('180');
  await expect(page.getByRole('checkbox')).toHaveCount(0);
  await page.getByRole('radio', { name: 'Cartão à vista' }).check();
  await expect(
    page.getByRole('button', { name: 'Continuar para o Asaas' }),
  ).toBeVisible();
  await expect(
    page.getByText(
      'Os dados do cartão serão preenchidos na página segura do Asaas.',
      { exact: false },
    ),
  ).toBeVisible();
});

test('does not submit an outdated discounted value after the lot changes', async ({
  page,
}) => {
  await page.route('**/api/vetex/checkout', (route) =>
    route.fulfill({
      status: 409,
      json: {
        message: 'O lote mudou. Confira o novo valor antes de confirmar.',
      },
    }),
  );
  await page.goto('/inscricao');
  await page.getByLabel('Nome completo').fill('Comprador Teste');
  await page.getByLabel('CPF', { exact: true }).fill('52998224725');
  await page.getByLabel('E-mail').fill('comprador@example.com');
  await page.getByLabel('WhatsApp com DDD').fill('11999999999');
  await page.route('**/api/vetex/offer', (route) =>
    route.fulfill({
      json: {
        ...offer,
        entryCents: 18000,
        replayCents: 18000,
        discounted: false,
      },
    }),
  );
  await page.getByRole('button', { name: 'Gerar Pix' }).click();
  await expect(page.locator('.error-message[role="alert"]')).toContainText(
    'O lote mudou',
  );
  await expect(page.locator('.checkout-total')).toContainText('180');
  await expect(page).toHaveURL('/inscricao');
});

test('WhatsApp PIX link shows the existing QR and switches to confirmation without creating a payment', async ({
  page,
}) => {
  let approved = false;
  let checkouts = 0;
  await page.route('**/api/vetex/checkout', (route) => {
    checkouts++;
    return route.abort();
  });
  await page.route(`**/api/vetex/pix/${token}`, (route) =>
    route.fulfill({
      json: {
        status: approved ? 'RECEIVED' : 'PENDING',
        paid: approved,
        amountCents: 13000,
        pixExpiresAt: new Date(Date.now() + 15 * 60000).toISOString(),
        pix: approved ? null : pending.pix,
      },
    }),
  );
  await page.goto(`/pix/${token}`);
  await expect(page.getByText('PIX-VETEX-TEST', { exact: true })).toBeVisible();
  await expect(
    page.getByRole('img', { name: 'QR Code do seu pagamento PIX' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: /Adicionar.*replay/ }),
  ).toHaveCount(0);
  approved = true;
  await page.getByRole('button', { name: 'Já paguei' }).click();
  await expect(
    page.getByRole('heading', { name: 'Pagamento confirmado.' }),
  ).toBeVisible();
  await expect(page.getByText('PIX-VETEX-TEST', { exact: true })).toHaveCount(
    0,
  );
  expect(checkouts).toBe(0);
});

test('expired PIX link offers a new enrollment and hides the old QR', async ({
  page,
}) => {
  await page.route(`**/api/vetex/pix/${token}`, (route) =>
    route.fulfill({
      json: {
        status: 'EXPIRED',
        paid: false,
        amountCents: 13000,
        pixExpiresAt: new Date(Date.now() - 60000).toISOString(),
        pix: null,
      },
    }),
  );
  await page.goto(`/pix/${token}`);
  await expect(
    page.getByRole('heading', { name: 'PIX expirado.' }),
  ).toBeVisible();
  await expect(page.getByRole('img', { name: /QR Code/ })).toHaveCount(0);
  await page.getByRole('link', { name: 'Voltar à inscrição' }).click();
  await expect(page).toHaveURL('/inscricao');
});

test('both payment pages hide the QR at the deadline even when status polling fails', async ({
  page,
}) => {
  await page.clock.install();
  const expiresAt = new Date(Date.now() + 60000).toISOString();
  let offline = false;
  const reply = (publicPix: boolean) =>
    offline
      ? {
          status: 503,
          json: { message: 'Falha temporária ao consultar pagamento.' },
        }
      : {
          json: {
            ...(publicPix ? {} : pending),
            status: 'PENDING',
            paid: false,
            amountCents: 13000,
            pixExpiresAt: expiresAt,
            pix: { ...pending.pix, expirationDate: expiresAt },
          },
        };
  await page.route(`**/api/vetex/pix/${token}`, (route) =>
    route.fulfill(reply(true)),
  );
  await page.route(`**/api/vetex/orders/${token}`, (route) =>
    route.fulfill(reply(false)),
  );
  await page.goto(`/pix/${token}`);
  await expect(page.getByText('PIX-VETEX-TEST', { exact: true })).toBeVisible();
  offline = true;
  await page.clock.fastForward(61000);
  await expect(
    page.getByRole('heading', { name: 'PIX expirado.' }),
  ).toBeVisible();
  await expect(page.getByText('PIX-VETEX-TEST', { exact: true })).toHaveCount(
    0,
  );

  offline = false;
  await page.goto(`/inscricao/${token}`);
  await expect(
    page.getByRole('heading', { name: 'PIX expirado.' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Abrir pagamento no Asaas' }),
  ).toHaveCount(0);
  await expect(
    page.getByRole('link', { name: 'Iniciar nova tentativa' }),
  ).toBeVisible();
});
