import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="wrap order-page">
      <p className="eyebrow">VETEX</p>
      <h1>
        Não encontramos
        <br />
        <em>essa página.</em>
      </h1>
      <p className="order-note">
        Confira o endereço ou volte para conhecer a imersão.
      </p>
      <Link className="button button-dark" href="/">
        Voltar ao início ↗
      </Link>
    </main>
  );
}
