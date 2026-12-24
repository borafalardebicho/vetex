import Link from 'next/link';
import { Brand } from '@/components/brand';
import { Checkout } from '@/components/checkout';

export default async function Registration({
  searchParams,
}: {
  searchParams: Promise<{ replay?: string }>;
}) {
  const { replay } = await searchParams;
  const token = replay && /^[a-f0-9-]{36}$/i.test(replay) ? replay : undefined;
  return (
    <>
      <header className="header wrap checkout-header">
        <Brand />
        <Link href="/">← Voltar à imersão</Link>
      </header>
      <main className="checkout-layout">
        <div className="checkout-intro">
          <p className="eyebrow">VETEX · COM DRA. HANNA BEZERRA</p>
          <h1>
            {token ? (
              <>
                Reveja.
                <br />
                Conecte.
                <br />
                <em>Aprofunde.</em>
              </>
            ) : (
              <>
                Seu próximo
                <br />
                passo começa
                <br />
                <em>aqui.</em>
              </>
            )}
          </h1>
          <p>
            {token
              ? 'Leve os aprendizados com você. Adicione o replay à sua inscrição aprovada e tenha um ano para revisitar as aulas.'
              : 'Dois encontros para ampliar seu olhar e conectar novos caminhos à sua prática veterinária.'}
          </p>
          <ul className="checkout-summary">
            <li>29/01/2027 · 18h30 às 22h</li>
            <li>30/01/2027 · 13h às 17h</li>
            <li>Horário de Brasília · Google Meet</li>
            <li>Interação pelo chat e materiais em PDF</li>
            <li>Orientações pelo grupo de WhatsApp do evento</li>
          </ul>
        </div>
        <Checkout enrollmentToken={token} />
      </main>
    </>
  );
}
