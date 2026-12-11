import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Essenza mía | Catálogo de aromas',
  description: 'Explora fragancias y aromas para tu piel y tu espacio.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}