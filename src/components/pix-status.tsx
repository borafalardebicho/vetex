'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { money, type PixPayment } from '@/lib/types';

export function PixStatus({ id }: { id: string }) {
  const [payment, setPayment] = useState<PixPayment | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState(0);
  const load = useCallback(async () => {
    setBusy(true);
    try {
      const response = await fetch(`/api/vetex/pix/${id}`, {
        cache: 'no-store',
      });
      const data = (await response.json()) as PixPayment & { message?: string };
      if (!response.ok)
        throw new Error(data.message ?? 'Não foi possível consultar o PIX.');
      setPayment(data);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Tente atualizar o pagamento.');
    } finally {
      setBusy(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
    const poll = setInterval(() => {
      if (document.visibilityState === 'visible') void load();
    }, 20000);
    setNow(Date.now());
    const clock = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      clearInterval(poll);
      clearInterval(clock);
    };
  }, [load]);

  const expired =
    !!payment &&
    !payment.paid &&
    (payment.status === 'EXPIRED' ||
      (!!payment.pixExpiresAt &&
        new Date(payment.pixExpiresAt).getTime() <= now &&
        ['CREATING', 'PENDING', 'OVERDUE', 'DELETED'].includes(
          payment.status,
        )));
  const terminal =
    !!payment &&
    [
      'DELETED',
      'FAILED',
      'REFUNDED',
      'REFUND_REQUESTED',
      'REFUND_IN_PROGRESS',
      'CHARGEBACK_REQUESTED',
    ].includes(payment.status);
  const qr = !expired && !terminal && !payment?.paid ? payment?.pix : null;

  return (
    <>
      <p className="eyebrow">VETEX · PAGAMENTO PIX</p>
      <h1>
        {payment?.paid
          ? 'Pagamento confirmado.'
          : expired
            ? 'PIX expirado.'
            : 'Conclua sua inscrição.'}
      </h1>
      <div className="checkout-card">
        {payment && (
          <div className="order-summary">
            <span>Seu pagamento</span>
            <strong>{money(payment.amountCents)}</strong>
          </div>
        )}
        <p role="status">
          {payment?.paid
            ? 'Sua compra está confirmada. Confira as orientações no WhatsApp cadastrado.'
            : expired
              ? 'O prazo de 30 minutos terminou. Volte à inscrição para gerar outro pagamento.'
              : terminal
                ? 'Este pagamento não está mais disponível.'
                : payment
                  ? 'Aguardando pagamento.'
                  : 'Consultando seu pagamento…'}
        </p>
        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}
        {qr && (
          <>
            <img
              className="pix-image"
              src={`data:image/png;base64,${qr.encodedImage}`}
              width={230}
              height={230}
              alt="QR Code do seu pagamento PIX"
            />
            <p className="pix-payload">{qr.payload}</p>
            <button
              className="button button-dark full"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(qr.payload);
                  setCopied(true);
                } catch {
                  setError(
                    'Selecione e copie o código exibido abaixo do QR Code.',
                  );
                }
              }}
            >
              {copied ? 'Código copiado ✓' : 'Copiar código PIX'}
            </button>
            <p className="checkout-fineprint">
              PIX válido até{' '}
              {new Intl.DateTimeFormat('pt-BR', {
                dateStyle: 'short',
                timeStyle: 'short',
                timeZone: 'America/Sao_Paulo',
              }).format(new Date(qr.expirationDate))}{' '}
              (Brasília).
            </p>
          </>
        )}
        <div className="order-actions">
          {!payment?.paid && (
            <button
              className="button button-outline full"
              onClick={() => void load()}
              disabled={busy}
            >
              {busy ? 'Atualizando…' : 'Já paguei · atualizar confirmação'}
            </button>
          )}
          {(expired || terminal) && (
            <Link className="button button-dark full" href="/inscricao">
              Voltar à inscrição
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
