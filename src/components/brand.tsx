import Link from 'next/link';

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="VETEX, início">
      vetex<span aria-hidden="true">✳</span>
      <small>COM DRA. HANNA BEZERRA</small>
    </Link>
  );
}
