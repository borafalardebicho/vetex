import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3004',
  ),
  title: 'VETEX — Uma nova perspectiva para a sua clínica',
  description:
    'Imersão online e ao vivo com a Dra. Hanna Bezerra. Dias 29 e 30 de janeiro de 2027. Raciocínio clínico, nutrição funcional e modulação intestinal.',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'VETEX · Imersão com Dra. Hanna Bezerra',
    description:
      'Dois encontros para ampliar seu olhar sobre a medicina veterinária. 29 e 30 de janeiro de 2027.',
    locale: 'pt_BR',
    type: 'website',
    images: ['/images/hanna-portrait.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
