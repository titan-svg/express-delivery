'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import StatsCard from '@/components/StatsCard';
import OrderCard from '@/components/OrderCard';
import { Order, DashboardStats } from '@/lib/types';
import {
  PackageIcon,
  TruckIcon,
  CheckCircleIcon,
  ClockIcon,
  UsersIcon,
  CurrencyIcon,
  ArrowRightIcon,
  PlusIcon,
} from '@/components/Icons';

export default function Dashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/orders');
        const data = await response.json();
        setOrders(data.orders);
        setStats(data.stats);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const recentOrders = orders.slice(0, 4);
  const activeOrders = orders.filter(o => ['pending', 'accepted', 'picked_up', 'in_transit'].includes(o.status));

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200">
              <div className="animate-shimmer h-4 w-20 rounded mb-3" />
              <div className="animate-shimmer h-8 w-16 rounded" />
            </div>
          ))}
        </div>
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200">
              <div className="flex gap-4">
                <div className="animate-shimmer w-12 h-12 rounded-xl" />
                <div className="flex-1">
                  <div className="animate-shimmer h-5 w-32 rounded mb-2" />
                  <div className="animate-shimmer h-4 w-48 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-slate-900 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-white"
      >
        <div className="relative z-10">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2">
            Bem-vindo ao ExpressGo
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-lg mb-4 sm:mb-6">
            Gerencie suas entregas em tempo real. Acompanhe pedidos, entregadores e métricas de desempenho.
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Link
              href="/orders"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-colors"
            >
              <PlusIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              Novo Pedido
            </Link>
            <Link
              href="/tracking"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-colors"
            >
              Rastrear Entrega
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-32 sm:w-48 lg:w-64 h-32 sm:h-48 lg:h-64 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-10 -right-10 opacity-10">
          <TruckIcon className="w-32 sm:w-48 lg:w-64 h-32 sm:h-48 lg:h-64" />
        </div>
      </motion.div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatsCard
            title="Total de Pedidos"
            value={stats.totalOrders}
            icon={<PackageIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />}
            trend={{ value: 12, isPositive: true }}
            delay={0}
          />
          <StatsCard
            title="Em Trânsito"
            value={stats.inTransitOrders}
            subtitle={`${stats.pendingOrders} pendentes`}
            icon={<TruckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />}
            delay={0.1}
          />
          <StatsCard
            title="Entregues Hoje"
            value={stats.deliveredToday}
            icon={<CheckCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />}
            trend={{ value: 8, isPositive: true }}
            delay={0.2}
          />
          <StatsCard
            title="Entregadores Ativos"
            value={`${stats.activeDrivers}/${stats.totalDrivers}`}
            icon={<UsersIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />}
            delay={0.3}
          />
        </div>
      )}

      {/* Secondary Stats */}
      {stats && (
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-slate-500">Receita do Dia</p>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mt-1">
                  R$ {stats.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <CurrencyIcon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600" />
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm text-slate-500">Tempo Médio de Entrega</p>
                <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mt-1">
                  {stats.avgDeliveryTime} min
                </p>
              </div>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                <ClockIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Active Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <div>
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900">Pedidos Ativos</h3>
            <p className="text-xs sm:text-sm text-slate-500">{activeOrders.length} pedidos em andamento</p>
          </div>
          <Link
            href="/orders"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg font-medium transition-colors"
          >
            Ver todos
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {recentOrders.map((order, index) => (
            <OrderCard key={order.id} order={order} index={index} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
