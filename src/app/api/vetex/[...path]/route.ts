import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

async function proxy(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  const allowed =
    (req.method === 'GET' &&
      (path.join('/') === 'offer' ||
        (path.length === 2 &&
          ['orders', 'pix'].includes(path[0]) &&
          /^[a-f0-9-]{36}$/i.test(path[1])))) ||
    (req.method === 'POST' && path.join('/') === 'checkout');
  if (!allowed)
    return NextResponse.json({ message: 'Não encontrado.' }, { status: 404 });
  const base = process.env.BFDB_API_URL;
  if (!base)
    return NextResponse.json(
      { message: 'As inscrições serão abertas em breve.' },
      { status: 503 },
    );
  if (req.method === 'POST') {
    const origin = req.headers.get('origin');
    if (
      origin &&
      origin !== req.nextUrl.origin &&
      origin !== process.env.NEXT_PUBLIC_SITE_URL
    ) {
      return NextResponse.json(
        { message: 'Origem inválida.' },
        { status: 403 },
      );
    }
  }
  try {
    const body = req.method === 'POST' ? await req.text() : undefined;
    if (body && body.length > 10000)
      return NextResponse.json(
        { message: 'Dados inválidos.' },
        { status: 413 },
      );
    const response = await fetch(
      `${base.replace(/\/$/, '')}/vetex/${path.join('/')}`,
      {
        method: req.method,
        headers: { 'Content-Type': 'application/json' },
        body,
        cache: 'no-store',
        signal: AbortSignal.timeout(75000),
      },
    );
    const data: unknown = await response.json();
    return NextResponse.json(data, {
      status: response.status,
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json(
      {
        message:
          'Não foi possível conectar. Aguarde e tente novamente; não repita o pagamento.',
      },
      { status: 503 },
    );
  }
}

export const GET = proxy;
export const POST = proxy;
