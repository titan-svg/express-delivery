'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OrderCard from '@/components/OrderCard';
import { Order } from '@/lib/types';
import { SearchIcon, PlusIcon, PackageIcon } from '@/components/Icons';

type FilterStatus = 'all' | 'pending' | 'in_transit' | 'delivered';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch('/api/orders');
        const data = await response.json();
        setOrders(data.orders);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.trackingCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.package.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterStatus === 'all' ||
      (filterStatus === 'pending' && order.status === 'pending') ||
      (filterStatus === 'in_transit' && ['accepted', 'picked_up', 'in_transit'].includes(order.status)) ||
      (filterStatus === 'delivered' && order.status === 'delivered');

    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    in_transit: orders.filter(o => ['accepted', 'picked_up', 'in_transit'].includes(o.status)).length,
    delivered: orders.filter(o => o.status === 'delivered').length,
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="animate-shimmer h-11 flex-1 rounded-xl" />
          <div className="animate-shimmer h-11 w-32 rounded-xl" />
        </div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-slate-200">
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
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Search and Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por código, cliente ou descrição..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium text-sm transition-colors">
          <PlusIcon className="w-5 h-5" />
          <span>Novo Pedido</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'Todos' },
          { key: 'pending', label: 'Pendentes' },
          { key: 'in_transit', label: 'Em Trânsito' },
          { key: 'delivered', label: 'Entregues' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilterStatus(key as FilterStatus)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-medium transition-all ${
              filterStatus === key
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
            }`}
          >
            {label}
            <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${
              filterStatus === key ? 'bg-white/20' : 'bg-slate-100'
            }`}>
              {statusCounts[key as FilterStatus]}
            </span>
          </button>
        ))}
      </div>

      {/* Orders List */}
      <AnimatePresence mode="wait">
        {filteredOrders.length > 0 ? (
          <motion.div
            key="orders"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3 sm:space-y-4"
          >
            {filteredOrders.map((order, index) => (
              <OrderCard key={order.id} order={order} index={index} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-12 sm:py-16 text-center"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4 sm:mb-6">
              <PackageIcon className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-2">
              Nenhum pedido encontrado
            </h3>
            <p className="text-sm text-slate-500 max-w-md">
              {searchQuery
                ? `Não há pedidos correspondentes a "${searchQuery}"`
                : 'Não há pedidos com o filtro selecionado'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
