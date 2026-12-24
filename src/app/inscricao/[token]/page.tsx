import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Brand } from '@/components/brand';
import { OrderStatus } from '@/components/order';

export default async function Confirmation({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  if (!/^[a-f0-9-]{36}$/i.test(token)) notFound();
  return (
    <>
      <header className="header wrap checkout-header">
        <Brand />
        <Link href="/">← Conheça a imersão</Link>
      </header>
      <main className="wrap order-page">
        <OrderStatus token={token} />
      </main>
    </>
  );
}
