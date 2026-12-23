'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { money, type Offer, type Order } from '@/lib/types';

function errorText(data: { message?: string | string[] }) {
  return Array.isArray(data.message)
    ? 'Confira os dados preenchidos e tente novamente.'
    : (data.message ?? 'Não foi possível continuar.');
}

export function Checkout({ enrollmentToken }: { enrollmentToken?: string }) {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [enrollment, setEnrollment] = useState<Order | null>(null);
  const [replay, setReplay] = useState(false);
  const [billing, setBilling] = useState<'PIX' | 'CREDIT_CARD'>('PIX');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const requestKey = useRef<string | null>(null);
  const router = useRouter();
  const replayOnly = !!enrollmentToken;
  const amount = replayOnly
    ? 18000
    : (offer?.entryCents ?? 18000) +
      (replay ? (offer?.replayCents ?? 18000) : 0);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const response = await fetch('/api/vetex/offer', { cache: 'no-store' });
        const data = (await response.json()) as Offer & { message?: string };
        if (!response.ok)
          throw new Error(
            data.message ?? 'Não foi possível consultar as inscrições.',
          );
        if (replayOnly) {
          const enrollmentResponse = await fetch(
            `/api/vetex/orders/${enrollmentToken}`,
            { cache: 'no-store' },
          );
          const order = (await enrollmentResponse.json()) as Order;
          if (!enrollmentResponse.ok || !order.canAddReplay)
            throw new Error(
              'Esta inscrição não está disponível para adicionar replay. Volte à sua confirmação.',
            );
          if (active) setEnrollment(order);
        }
        if (active) {
          setOffer(data);
          setError('');
        }
      } catch (e) {
        if (active)
          setError(
            e instanceof Error ? e.message : 'Não foi possível carregar.',
          );
      }
    }
    void load();
    return () => {
      active = false;
    };
  }, [enrollmentToken, replayOnly, attempt]);

  // Retain the idempotency key across a reload/network failure. A changed cart starts a new attempt.
  function keyFor(signature: string) {
    const storageKey = 'vetex-checkout-attempt';
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as { signature: string; key: string };
        if (parsed.signature === signature) return parsed.key;
      }
    } catch {
      /* Session storage may be disabled. */
    }
    const key = requestKey.current ?? crypto.randomUUID();
    requestKey.current = key;
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ signature, key }));
    } catch {
      /* Memory key remains. */
    }
    return key;
  }

  function resetAttempt() {
    requestKey.current = null;
    try {
      sessionStorage.removeItem('vetex-checkout-attempt');
    } catch {
      /* Optional storage. */
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading || !offer?.available) return;
    setLoading(true);
    setError('');
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get('name') ?? '').trim(),
      cpf: String(form.get('cpf') ?? '').replace(/\D/g, ''),
      email: String(form.get('email') ?? '').trim(),
      phone: String(form.get('phone') ?? '').replace(/\D/g, ''),
      billingType: billing,
      includesReplay: replayOnly || replay,
      expectedAmountCents: amount,
      ...(enrollmentToken ? { enrollmentToken } : {}),
    };
    const signature = JSON.stringify(values);
    const key = keyFor(signature);
    try {
      const response = await fetch('/api/vetex/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, requestKey: key }),
      });
      const data = (await response.json()) as {
        token?: string;
        message?: string | string[];
      };
      if (!response.ok || !data.token) {
        if (response.status === 400 || response.status === 409) resetAttempt();
        if (response.status === 409) {
          const fresh = await fetch('/api/vetex/offer', { cache: 'no-store' });
          if (fresh.ok) setOffer((await fresh.json()) as Offer);
        }
        throw new Error(errorText(data));
      }
      router.push(`/inscricao/${data.token}`);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Falha de conexão. Tente novamente sem repetir o pagamento.',
      );
      setLoading(false);
    }
  }

  if (!offer || (replayOnly && !enrollment))
    return (
      <div className="checkout-card">
        <p role="status">{error || 'Consultando inscrições…'}</p>
        {error && (
          <button
            className="button button-outline"
            onClick={() => setAttempt((value) => value + 1)}
          >
            Tentar novamente
          </button>
        )}
      </div>
    );
  if (!offer.available)
    return (
      <div className="checkout-card">
        <h2>Inscrições em breve</h2>
        <p>Estamos preparando tudo para o nosso encontro. Volte em breve.</p>
      </div>
    );

  return (
    <form className="checkout-card" onSubmit={submit}>
      <h2>
        {replayOnly ? 'Adicione seu replay' : 'Vamos reservar seu lugar?'}
      </h2>
      {offer.discounted && !replayOnly && (
        <p className="info-message">
          Lote inicial: R$50 de desconto na inscrição e no replay comprado
          junto.
        </p>
      )}
      <div className="form-field">
        <label htmlFor="name">Nome completo</label>
        <input
          id="name"
          name="name"
          required
          minLength={3}
          maxLength={120}
          autoComplete="name"
          placeholder="Como você se chama?"
          disabled={loading}
        />
      </div>
      <div className="form-field">
        <label htmlFor="cpf">CPF</label>
        <input
          id="cpf"
          name="cpf"
          required
          inputMode="numeric"
          maxLength={14}
          minLength={11}
          placeholder="000.000.000-00"
          aria-describedby={replayOnly ? 'cpf-help' : undefined}
          disabled={loading}
        />
        {replayOnly && (
          <small id="cpf-help">Use o mesmo CPF da inscrição aprovada.</small>
        )}
      </div>
      <div className="form-field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="voce@exemplo.com"
          disabled={loading}
        />
      </div>
      <div className="form-field">
        <label htmlFor="phone">WhatsApp com DDD</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          required
          minLength={10}
          maxLength={20}
          autoComplete="tel"
          placeholder="(11) 99999-9999"
          disabled={loading}
        />
      </div>
      {!replayOnly && (
        <label className="replay-choice">
          <input
            type="checkbox"
            checked={replay}
            onChange={(e) => {
              setReplay(e.target.checked);
              resetAttempt();
            }}
            disabled={loading}
          />
          <span>
            <strong>
              Sim, quero 1 ano de replay · +{money(offer.replayCents)}
            </strong>
            <small>
              Gravações na Kiwify por um ano a partir da liberação do seu
              acesso. Se comprar depois, o replay custa R$180.
            </small>
          </span>
        </label>
      )}
      {replayOnly && (
        <p className="info-message">
          Um ano de acesso às gravações na Kiwify a partir da liberação do seu
          acesso. Orientações pelo grupo de WhatsApp.
        </p>
      )}
      <fieldset className="billing-options" disabled={loading}>
        <legend>Como você prefere pagar?</legend>
        <div className="billing-buttons">
          <label>
            <input
              type="radio"
              name="billing"
              value="PIX"
              checked={billing === 'PIX'}
              onChange={() => {
                setBilling('PIX');
                resetAttempt();
              }}
            />
            Pix
          </label>
          <label>
            <input
              type="radio"
              name="billing"
              value="CREDIT_CARD"
              checked={billing === 'CREDIT_CARD'}
              onChange={() => {
                setBilling('CREDIT_CARD');
                resetAttempt();
              }}
            />
            Cartão à vista
          </label>
        </div>
      </fieldset>
      <div className="checkout-total">
        <span>Total à vista</span>
        <strong>{money(amount)}</strong>
      </div>
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      <button
        className="button button-dark full"
        type="submit"
        disabled={loading}
      >
        {loading
          ? 'Preparando seu pagamento…'
          : billing === 'PIX'
            ? 'Gerar Pix'
            : 'Continuar para o Asaas'}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="checkout-fineprint">
        {billing === 'CREDIT_CARD'
          ? 'Os dados do cartão serão preenchidos na página segura do Asaas.'
          : 'Você receberá um QR Code e o código Pix Copia e Cola.'}{' '}
        Após a aprovação, você receberá o convite do grupo pelo WhatsApp
        cadastrado, quando as orientações forem liberadas.
      </p>
      <p className="checkout-fineprint">
        Seus dados serão usados para processar a inscrição e comunicar os
        acessos ao evento. Guarde o link de confirmação da compra.
      </p>
    </form>
  );
}
