'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import DriverCard from '@/components/DriverCard';
import { Driver } from '@/lib/types';
import { SearchIcon, UsersIcon, PlusIcon } from '@/components/Icons';

type FilterStatus = 'all' | 'available' | 'busy' | 'offline';

export default function DriverPage() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');

  useEffect(() => {
    async function fetchDrivers() {
      try {
        const response = await fetch('/api/drivers');
        const data = await response.json();
        setDrivers(data.drivers);
      } catch (error) {
        console.error('Error fetching drivers:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchDrivers();
  }, []);

  const filteredDrivers = drivers.filter(driver => {
    const matchesSearch =
      driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      driver.vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterStatus === 'all' || driver.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: drivers.length,
    available: drivers.filter(d => d.status === 'available').length,
    busy: drivers.filter(d => d.status === 'busy').length,
    offline: drivers.filter(d => d.status === 'offline').length,
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="animate-shimmer h-11 flex-1 rounded-xl" />
          <div className="animate-shimmer h-11 w-40 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-slate-200">
              <div className="flex gap-4">
                <div className="animate-shimmer w-12 h-12 rounded-xl" />
                <div className="flex-1">
                  <div className="animate-shimmer h-5 w-32 rounded mb-2" />
                  <div className="animate-shimmer h-4 w-24 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>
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
            placeholder="Buscar por nome, email ou placa..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
          />
        </div>
        <button className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-medium text-sm transition-colors">
          <PlusIcon className="w-5 h-5" />
          <span>Adicionar Entregador</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'Todos' },
          { key: 'available', label: 'Disponíveis' },
          { key: 'busy', label: 'Em Entrega' },
          { key: 'offline', label: 'Offline' },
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

      {/* Drivers Grid */}
      {filteredDrivers.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {filteredDrivers.map((driver, index) => (
            <DriverCard key={driver.id} driver={driver} index={index} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-12 sm:py-16 text-center"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 flex items-center justify-center mb-4 sm:mb-6">
            <UsersIcon className="w-8 h-8 sm:w-10 sm:h-10 text-slate-400" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-slate-800 mb-2">
            Nenhum entregador encontrado
          </h3>
          <p className="text-sm text-slate-500">
            {searchQuery
              ? `Não há entregadores correspondentes a "${searchQuery}"`
              : 'Não há entregadores com o status selecionado'}
          </p>
        </motion.div>
      )}
    </div>
  );
}
