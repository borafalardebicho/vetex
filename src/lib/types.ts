export type Offer = {
  available: boolean;
  entryCents: number;
  replayCents: number;
  laterReplayCents: number;
  discounted: boolean;
  mentoringAvailable: boolean;
};

export type Order = {
  token: string;
  kind: 'ENTRY' | 'REPLAY';
  status: string;
  paid: boolean;
  amountCents: number;
  includesReplay: boolean;
  hasReplay: boolean;
  billingType: 'PIX' | 'CREDIT_CARD';
  invoiceUrl: string | null;
  pixExpiresAt: string | null;
  pix: { encodedImage: string; payload: string; expirationDate: string } | null;
  mentoring: boolean;
  whatsappWelcomeStatus: string | null;
  canAddReplay: boolean;
};

export const money = (cents: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(cents / 100);

export type PixPayment = Pick<
  Order,
  'status' | 'paid' | 'amountCents' | 'pixExpiresAt' | 'pix'
>;
