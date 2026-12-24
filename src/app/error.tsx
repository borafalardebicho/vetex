'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap order-page">
      <p className="eyebrow">VETEX</p>
      <h1>
        Vamos tentar
        <br />
        <em>mais uma vez?</em>
      </h1>
      <p className="order-note">
        Não foi possível carregar esta página. Se você já iniciou um pagamento,
        aguarde a confirmação antes de realizar outra compra.
      </p>
      <button className="button button-dark" onClick={reset}>
        Tentar novamente ↗
      </button>
    </main>
  );
}
