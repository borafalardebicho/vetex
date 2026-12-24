import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Brand } from '@/components/brand';
import { PixStatus } from '@/components/pix-status';

export const metadata = {
  title: 'Seu pagamento PIX · VETEX',
  robots: { index: false, follow: false },
  referrer: 'no-referrer' as const,
};

export default async function PixPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^[a-f0-9-]{36}$/i.test(id)) notFound();
  return (
    <>
      <header className="header wrap checkout-header">
        <Brand />
        <Link href="/">← Conheça a imersão</Link>
      </header>
      <main className="wrap order-page">
        <PixStatus id={id} />
      </main>
    </>
  );
}
