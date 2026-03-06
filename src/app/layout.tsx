'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

const pageTitles: Record<string, { title: string; subtitle?: string }> = {
  '/': { title: 'Dashboard', subtitle: 'Visão geral das entregas' },
  '/orders': { title: 'Pedidos', subtitle: 'Gerenciar todos os pedidos' },
  '/tracking': { title: 'Rastreamento', subtitle: 'Rastrear entregas em tempo real' },
  '/driver': { title: 'Entregadores', subtitle: 'Equipe de entrega' },
  '/admin': { title: 'Administração', subtitle: 'Painel administrativo' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isTrackingDetail = pathname.startsWith('/tracking/');
  const pageInfo = isTrackingDetail
    ? { title: 'Rastreamento', subtitle: 'Detalhes do pedido' }
    : pageTitles[pathname] || { title: 'ExpressGo' };

  return (
    <html lang="pt-BR">
      <head>
        <title>ExpressGo - Entregas Expressas</title>
        <meta name="description" content="Sistema de entregas expressas em tempo real" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="antialiased">
        <div className="flex min-h-screen bg-slate-50">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <div className="flex-1 flex flex-col min-w-0">
            <Header
              onMenuClick={() => setSidebarOpen(true)}
              title={pageInfo.title}
              subtitle={pageInfo.subtitle}
            />
            <main className="flex-1 p-3 sm:p-4 lg:p-8 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
