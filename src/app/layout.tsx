import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import SupabaseAuthListener from '@/components/SupabaseAuthListener';

export const viewport: Viewport = {
  themeColor: '#070709',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'Bira Motos Belém | Motos Seminovas com Garantia e Procedência',
  description:
    'Empresa do Grupo Bira (desde 1978). Motos 100% seminovas revisadas em Belém/PA com quilometragem real, garantia de 90 dias, financiamento facilitado e a melhor avaliação na sua moto usada.',
  keywords: [
    'Bira Motos Belém',
    'Motos Seminovas Belém PA',
    'Grupo Bira Motos',
    'Comprar moto usada Belém',
    'Troca de moto Belém',
    'Padre Eutíquio 2375',
  ],
  authors: [{ name: 'Bira Motos Belém — Grupo Bira' }],
  icons: {
    icon: '/bira-logo.svg',
  },
  openGraph: {
    title: 'Bira Motos Belém | Confiança que atravessa gerações, agora em duas rodas',
    description:
      'Motos 100% seminovas com revisão mecânica comprovada, garantia de 90 dias de motor e câmbio e a melhor avaliação na troca em Belém/PA.',
    siteName: 'Bira Motos Belém',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-[#F8F8FA] font-sans antialiased min-h-screen flex flex-col selection:bg-bira-red selection:text-white relative">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[1] bg-grain opacity-90"
        />
        <div className="relative z-[2] flex flex-col min-h-screen">
          <SupabaseAuthListener />
          <Navbar />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <MobileBottomNav />
        </div>
      </body>
    </html>
  );
}
