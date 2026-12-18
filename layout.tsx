import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ROCA ATELIER — Design que transforma espaços',
  description: 'Uma experiência editorial para explorar o design e os produtos oficiais Roca Brasil.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
