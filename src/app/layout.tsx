
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'fitly. | Plano de Calistenia Personalizado',
  description: 'Alcance o corpo dos seus sonhos com o plano de treino personalizado da fitly.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
      </head>
      <body className="antialiased min-h-screen bg-white flex flex-col font-['Montserrat',sans-serif] overflow-x-hidden">
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white"><div className="w-8 h-8 border-4 border-[#007bff] border-t-transparent rounded-full animate-spin" /></div>}>
            {children}
          </Suspense>
        </main>
        <Toaster />
      </body>
    </html>
  );
}
