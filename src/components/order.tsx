'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { type Order, money } from '@/lib/types';

const labels: Record<string, string> = {
  EXPIRED:
    'PIX expirado. Inicie uma nova inscrição para gerar outro pagamento.',
  CREATING:
    'Estamos preparando seu pagamento. Aguarde a confirmação antes de iniciar outra tentativa.',
  PENDING: 'Aguardando pagamento.',
  OVERDUE:
    'Pagamento vencido. Confira a disponibilidade no Asaas antes de pagar.',
  AWAITING_RISK_ANALYSIS: 'Pagamento em análise. Aguarde a aprovação.',
  AUTHORIZED: 'Cartão autorizado. Aguardando confirmação do pagamento.',
  FAILED:
    'Não foi possível gerar o pagamento. Você pode iniciar uma nova tentativa.',
  REFUNDED: 'Pagamento estornado.',
  REFUND_REQUESTED: 'Estorno solicitado.',
  REFUND_IN_PROGRESS: 'Estorno em andamento.',
  DELETED: 'Cobrança cancelada.',
  CHARGEBACK_REQUESTED: 'Pagamento em contestação.',
};

function safeInvoice(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' &&
      (url.hostname === 'asaas.com' || url.hostname.endsWith('.asaas.com'))
      ? url.href
      : null;
  } catch {
    return null;
  }
}

export function OrderStatus({ token }: { token: string }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(0);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const load = useCallback(async () => {
    setBusy(true);
    try {
      const response = await fetch(`/api/vetex/orders/${token}`, {
        cache: 'no-store',
      });
      const data = (await response.json()) as Order & { message?: string };
      if (!response.ok)
        throw new Error(
          data.message ?? 'Não foi possível consultar sua inscrição.',
        );
      setOrder(data);
      setError('');
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Falha ao atualizar. Tente novamente.',
      );
    } finally {
      setBusy(false);
    }
  }, [token]);

  useEffect(() => {
    void load();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, 20000);
    return () => clearInterval(interval);
  }, [load]);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setError('Selecione e copie o código exibido abaixo do QR Code.');
    }
  }

  if (!order)
    return (
      <div className="checkout-card">
        <p role="status">{error || 'Consultando seu pagamento…'}</p>
        {error && (
          <button
            className="button button-outline"
            onClick={() => void load()}
            disabled={busy}
          >
            Tentar novamente
          </button>
        )}
      </div>
    );
  const expired =
    !order.paid &&
    (order.status === 'EXPIRED' ||
      (!!order.pixExpiresAt &&
        new Date(order.pixExpiresAt).getTime() <= now &&
        ['CREATING', 'PENDING', 'OVERDUE', 'DELETED'].includes(order.status)));
  const invoice = expired ? null : safeInvoice(order.invoiceUrl);
  const terminal =
    expired || ['FAILED', 'DELETED', 'REFUNDED'].includes(order.status);
  return (
    <>
      <div className="order-state" aria-hidden="true">
        {order.paid ? '✓' : '↗'}
      </div>
      <p className="eyebrow">
        VETEX · SUA {order.kind === 'REPLAY' ? 'COMPRA DO REPLAY' : 'INSCRIÇÃO'}
      </p>
      <h1>
        {order.paid ? (
          <>
            Está confirmado.
            <br />
            <em>Nos vemos no VETEX!</em>
          </>
        ) : expired ? (
          <>PIX expirado.</>
        ) : (
          <>
            Falta pouco para
            <br />
            <em>o nosso encontro.</em>
          </>
        )}
      </h1>
      <div className="checkout-card">
        <div className="order-summary">
          <span>
            {order.kind === 'REPLAY'
              ? 'Replay por 1 ano'
              : order.includesReplay
                ? 'Imersão + replay por 1 ano'
                : 'Imersão ao vivo'}
          </span>
          <strong>{money(order.amountCents)}</strong>
        </div>
        <p className="order-status-label" role="status">
          {order.paid
            ? 'Pagamento aprovado.'
            : (labels[expired ? 'EXPIRED' : order.status] ??
              'Aguardando atualização do pagamento.')}
        </p>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        {order.paid ? (
          <>
            <ul className="check-list">
              <li>29/01/2027 · 18h30 às 22h</li>
              <li>30/01/2027 · 13h às 17h</li>
              <li>Horário de Brasília · Google Meet</li>
              <li>PDFs exclusivos e materiais das aulas</li>
              {order.hasReplay && <li>Replay na Kiwify com 1 ano de acesso</li>}
            </ul>
            {order.mentoring && (
              <p className="info-message">
                <strong>Você está entre os 5 primeiros!</strong>
                <br />
                Sua inscrição inclui uma participação em uma reunião exclusiva
                da mentoria da Dra. Hanna Bezerra. Os detalhes serão informados
                no grupo do evento.
              </p>
            )}
            <p className="info-message">
              {['SENT', 'WAITING_CONFIRMATION', 'DELIVERED', 'READ'].includes(
                order.whatsappWelcomeStatus ?? '',
              )
                ? 'O convite do grupo foi encaminhado para o WhatsApp cadastrado. Confira suas mensagens.'
                : 'Você receberá o convite para o grupo do evento pelo WhatsApp cadastrado, quando as orientações forem liberadas.'}{' '}
              As orientações de acesso
              {order.hasReplay
                ? ' aos encontros e ao replay'
                : ' aos encontros'}{' '}
              serão compartilhadas por lá.
            </p>
            <div className="order-actions">
              {order.canAddReplay && (
                <Link
                  href={`/inscricao?replay=${token}`}
                  className="button button-outline full"
                >
                  Adicionar 1 ano de replay · R$180{' '}
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </>
        ) : (
          <>
            {order.pix && !expired && (
              <>
                <img
                  className="pix-image"
                  src={`data:image/png;base64,${order.pix.encodedImage}`}
                  width={230}
                  height={230}
                  alt="QR Code para pagar sua inscrição por Pix"
                />
                <p className="pix-payload">{order.pix.payload}</p>
                <button
                  className="button button-dark full"
                  onClick={() => void copy(order.pix!.payload)}
                >
                  {copied ? 'Código copiado ✓' : 'Copiar código Pix'}
                </button>
                <p className="checkout-fineprint">
                  PIX válido até:{' '}
                  {new Intl.DateTimeFormat('pt-BR', {
                    dateStyle: 'short',
                    timeStyle: 'short',
                    timeZone: 'America/Sao_Paulo',
                  }).format(new Date(order.pix.expirationDate))}{' '}
                  (Brasília).
                </p>
              </>
            )}
            <div className="order-actions">
              {invoice && !terminal && (
                <a
                  href={invoice}
                  className="button button-dark full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {order.billingType === 'CREDIT_CARD'
                    ? 'Pagar com cartão no Asaas'
                    : 'Abrir pagamento no Asaas'}{' '}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              <button
                className="button button-outline full"
                onClick={() => void load()}
                disabled={busy}
              >
                {busy ? 'Atualizando…' : 'Já paguei · atualizar confirmação'}
              </button>
              {terminal && (
                <Link className="retry-link" href="/inscricao">
                  Iniciar nova tentativa
                </Link>
              )}
            </div>
          </>
        )}
        <p className="order-note">
          Guarde este link para acompanhar sua compra. Ele é pessoal e permite
          acessar os benefícios da sua inscrição.
        </p>
      </div>
    </>
  );
}
