'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { money, type Offer } from '@/lib/types';

export function OfferSection() {
  const [offer, setOffer] = useState<Offer | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch('/api/vetex/offer', { cache: 'no-store' });
        if (!response.ok) throw new Error();
        const value = (await response.json()) as Offer;
        if (active) {
          setOffer(value);
          setError(false);
        }
      } catch {
        if (active) setError(true);
      }
    };
    void load();
    const interval = setInterval(() => {
      void load();
    }, 60000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      className="offer-section section"
      id="inscricao"
      aria-labelledby="offer-title"
    >
      <div className="offer-intro">
        <p className="eyebrow">UM ENCONTRO COM O SEU PRÓXIMO PASSO</p>
        <h2 id="offer-title">
          Um novo olhar.
          <br />A mesma <em>vocação.</em>
        </h2>
        <p>
          Reserve dois dias para sair do automático e abrir espaço para uma
          prática clínica com mais conexão.
        </p>
        <div className="offer-reminder">
          <span className="tiny-flower" aria-hidden="true">
            ✳
          </span>
          <p>
            29 e 30 de janeiro de 2027
            <br />
            <strong>Online, ao vivo, com a Hanna.</strong>
          </p>
        </div>
      </div>
      <div className="offer-card">
        <div className="card-top">
          <span className="eyebrow">SUA INSCRIÇÃO NA IMERSÃO</span>
          <span className="pill">DOIS ENCONTROS</span>
        </div>
        {offer?.discounted && (
          <p className="discount-label">R$50 de desconto no lote inicial</p>
        )}
        <p className="price">
          {offer ? money(offer.entryCents) : 'R$180'}
          <span>à vista</span>
        </p>
        {offer?.discounted && <p className="old-price">Valor regular: R$180</p>}
        <ul className="check-list">
          <li>Os dois encontros ao vivo pelo Google Meet</li>
          <li>Interação com a Hanna pelo chat</li>
          <li>PDFs exclusivos e materiais das aulas</li>
          <li>Grupo de WhatsApp do evento</li>
        </ul>
        <div className="replay-note">
          <span aria-hidden="true">↺</span>
          <p>
            <strong>Quer rever no seu tempo?</strong>
            <br />
            Adicione o replay por mais {money(offer?.replayCents ?? 18000)} na
            inscrição e tenha <strong>1 ano de acesso na Kiwify.</strong>
          </p>
        </div>
        {offer?.available ? (
          <Link className="button button-dark full" href="/inscricao">
            Quero participar da imersão <span aria-hidden="true">↗</span>
          </Link>
        ) : (
          <p className="sales-status" role="status">
            {error
              ? 'Inscrições indisponíveis no momento. Tente novamente em breve.'
              : offer
                ? 'Inscrições em breve.'
                : 'Consultando inscrições…'}
          </p>
        )}
        <p className="payment-caption">
          Pix ou cartão de crédito à vista · Pagamento pelo Asaas
        </p>
        <p className="offer-terms">
          Desconto de R$50 na inscrição e no replay comprado junto enquanto
          houver menos de 10 compradores com pagamento aprovado. Replay comprado
          depois: R$180. Pagamentos pendentes não garantem posição entre os
          primeiros compradores.
        </p>
      </div>
    </section>
  );
}
