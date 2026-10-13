import type { Metadata } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import Nav from '@/components/Nav';
import './globals.css';

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-main',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Séraphine — Bar à vins nature & cantine du soir, Paris 11',
  description:
    'Séraphine, cantine du soir et cave vivante à Paris 11ᵉ : vins nature, assiettes à partager, épaule d’agneau braisée sept heures. Réservez ou commandez en click & collect.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={bricolageGrotesque.variable}>
      <body
        style={{
          fontFamily: 'var(--font-main), system-ui, sans-serif',
        }}
      >
        <Nav />
        {children}
      </body>
    </html>
  );
}
