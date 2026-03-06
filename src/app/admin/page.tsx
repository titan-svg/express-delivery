'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Order, Driver, DashboardStats } from '@/lib/types';
import {
  PackageIcon,
  TruckIcon,
  UsersIcon,
  CurrencyIcon,
  CheckCircleIcon,
  ClockIcon,
  ChartIcon,
  SettingsIcon,
  AlertIcon,
  StarIcon,
} from '@/components/Icons';

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'drivers'>('overview');

  useEffect(() => {
    async function fetchData() {
      try {
        const [ordersRes, driversRes] = await Promise.all([
          fetch('/api/orders'),
          fetch('/api/drivers'),
        ]);
        const ordersData = await ordersRes.json();
        const driversData = await driversRes.json();

        setOrders(ordersData.orders);
        setStats(ordersData.stats);
        setDrivers(driversData.drivers);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const statusColors: Record<string, string> = {
    pending: 'bg-slate-100 text-slate-700',
    accepted: 'bg-blue-100 text-blue-700',
    picked_up: 'bg-amber-100 text-amber-700',
    in_transit: 'bg-amber-100 text-amber-700',
    delivered: 'bg-emerald-100 text-emerald-700',
  };

  const statusLabels: Record<string, string> = {
    pending: 'Pendente',
    accepted: 'Aceito',
    picked_up: 'Coletado',
    in_transit: 'Em Trânsito',
    delivered: 'Entregue',
  };

  const driverStatusColors: Record<string, string> = {
    available: 'bg-emerald-100 text-emerald-700',
    busy: 'bg-amber-100 text-amber-700',
    offline: 'bg-slate-100 text-slate-700',
  };

  const driverStatusLabels: Record<string, string> = {
    available: 'Disponível',
    busy: 'Ocupado',
    offline: 'Offline',
  };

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
        <div className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200">
          <div className="animate-shimmer h-64 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Admin Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <SettingsIcon className="w-5 h-5 text-amber-500" />
              <span className="text-amber-500 text-sm font-medium">Painel Administrativo</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold">Central de Controle</h2>
            <p className="text-slate-400 text-sm mt-1">
              Gerencie pedidos, entregadores e monitore métricas em tempo real
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-lg font-medium text-sm transition-colors">
              Exportar Relatório
            </button>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs sm:text-sm text-slate-500">Total de Pedidos</span>
              <PackageIcon className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">{stats.totalOrders}</p>
            <p className="text-xs text-emerald-600 mt-1">+12% vs ontem</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs sm:text-sm text-slate-500">Receita do Dia</span>
              <CurrencyIcon className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              R$ {stats.revenue.toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-emerald-600 mt-1">+8% vs média</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs sm:text-sm text-slate-500">Entregadores Ativos</span>
              <UsersIcon className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              {stats.activeDrivers}/{stats.totalDrivers}
            </p>
            <p className="text-xs text-slate-500 mt-1">{stats.totalDrivers - stats.activeDrivers} offline</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs sm:text-sm text-slate-500">Tempo Médio</span>
              <ClockIcon className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">{stats.avgDeliveryTime} min</p>
            <p className="text-xs text-emerald-600 mt-1">-5 min vs média</p>
          </motion.div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 overflow-x-auto pb-px">
        {[
          { key: 'overview', label: 'Visão Geral', icon: ChartIcon },
          { key: 'orders', label: 'Pedidos', icon: PackageIcon },
          { key: 'drivers', label: 'Entregadores', icon: TruckIcon },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === key
                ? 'text-amber-600 border-b-2 border-amber-500 -mb-px'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Atividade Recente</h3>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    order.status === 'delivered' ? 'bg-emerald-500' :
                    order.status === 'in_transit' ? 'bg-amber-500' : 'bg-slate-300'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {order.trackingCode}
                    </p>
                    <p className="text-xs text-slate-500">{order.customerName}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                    {statusLabels[order.status]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Métricas de Desempenho</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Taxa de Conclusão</span>
                  <span className="font-medium text-slate-900">92%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full" style={{ width: '92%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Entregas no Prazo</span>
                  <span className="font-medium text-slate-900">87%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: '87%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Satisfação do Cliente</span>
                  <span className="font-medium text-slate-900">95%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full" style={{ width: '95%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">Utilização da Frota</span>
                  <span className="font-medium text-slate-900">78%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500 rounded-full" style={{ width: '78%' }} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 sm:p-6 border border-slate-200 lg:col-span-2"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Alertas do Sistema</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                <AlertIcon className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-800">3 pedidos aguardando atribuição</p>
                  <p className="text-xs text-amber-600 mt-0.5">Pedidos pendentes há mais de 15 minutos</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                <TruckIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-blue-800">2 entregadores próximos de completar rota</p>
                  <p className="text-xs text-blue-600 mt-0.5">Estarão disponíveis em ~10 minutos</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <CheckCircleIcon className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-emerald-800">Meta diária 85% atingida</p>
                  <p className="text-xs text-emerald-600 mt-0.5">Faltam 3 entregas para completar a meta</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {activeTab === 'orders' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left p-4 font-semibold text-slate-700">Código</th>
                  <th className="text-left p-4 font-semibold text-slate-700 hidden sm:table-cell">Cliente</th>
                  <th className="text-left p-4 font-semibold text-slate-700 hidden md:table-cell">Destino</th>
                  <th className="text-left p-4 font-semibold text-slate-700">Status</th>
                  <th className="text-left p-4 font-semibold text-slate-700 hidden lg:table-cell">Valor</th>
                  <th className="text-left p-4 font-semibold text-slate-700">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <span className="font-mono font-medium text-slate-900">{order.trackingCode}</span>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <span className="text-slate-700">{order.customerName}</span>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <span className="text-slate-500 truncate block max-w-[200px]">
                        {order.delivery.neighborhood}, {order.delivery.city}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                        {statusLabels[order.status]}
                      </span>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <span className="font-medium text-slate-900">R$ {order.price.toFixed(2)}</span>
                    </td>
                    <td className="p-4">
                      <button className="text-amber-600 hover:text-amber-700 font-medium text-sm">
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {activeTab === 'drivers' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {drivers.map((driver, index) => (
            <motion.div
              key={driver.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200"
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  {driver.avatar ? (
                    <img
                      src={driver.avatar}
                      alt={driver.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center">
                      <span className="text-lg font-bold text-slate-500">{driver.name.charAt(0)}</span>
                    </div>
                  )}
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${
                    driver.status === 'available' ? 'bg-emerald-500' :
                    driver.status === 'busy' ? 'bg-amber-500' : 'bg-slate-400'
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-900">{driver.name}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <StarIcon className="w-4 h-4 text-amber-500" />
                    <span className="text-sm text-slate-600">{driver.rating}</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-sm text-slate-500">{driver.totalDeliveries} entregas</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${driverStatusColors[driver.status]}`}>
                    {driverStatusLabels[driver.status]}
                  </span>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-medium transition-colors">
                      Mensagem
                    </button>
                    <button className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-lg text-xs font-medium transition-colors">
                      Atribuir
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-500">
                <p>{driver.vehicle.model} - {driver.vehicle.plate}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
