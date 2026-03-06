'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { SearchIcon, PackageIcon, TruckIcon, MapPinIcon } from '@/components/Icons';

export default function TrackingPage() {
  const router = useRouter();
  const [trackingCode, setTrackingCode] = useState('');
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingCode.trim()) {
      setError('Digite um código de rastreamento');
      return;
    }

    // Try to find the order
    try {
      const response = await fetch(`/api/orders/${trackingCode}`);
      if (response.ok) {
        const data = await response.json();
        router.push(`/tracking/${data.order.id}`);
      } else {
        setError('Pedido não encontrado. Verifique o código e tente novamente.');
      }
    } catch {
      setError('Erro ao buscar pedido. Tente novamente.');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Search Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-slate-200 shadow-sm"
      >
        <div className="text-center mb-6 sm:mb-8">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-900 flex items-center justify-center mx-auto mb-4">
            <MapPinIcon className="w-7 h-7 sm:w-8 sm:h-8 text-amber-500" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Rastrear Entrega
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            Digite o código de rastreamento para acompanhar seu pedido
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label htmlFor="tracking" className="block text-sm font-medium text-slate-700 mb-2">
              Código de Rastreamento
            </label>
            <div className="relative">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                id="tracking"
                type="text"
                value={trackingCode}
                onChange={(e) => {
                  setTrackingCode(e.target.value);
                  setError('');
                }}
                placeholder="Ex: EXP-2024-001847"
                className="w-full pl-12 pr-4 py-3 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl text-base text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent focus:bg-white transition-all"
              />
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-sm text-red-500"
              >
                {error}
              </motion.p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 sm:py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold text-base transition-colors"
          >
            Rastrear Pedido
          </button>
        </form>

        {/* Quick Access - Recent Codes */}
        <div className="mt-6 sm:mt-8 pt-6 border-t border-slate-100">
          <p className="text-xs sm:text-sm text-slate-500 mb-3">Códigos de exemplo para teste:</p>
          <div className="flex flex-wrap gap-2">
            {['EXP-2024-001847', 'EXP-2024-001846', 'EXP-2024-001845'].map((code) => (
              <button
                key={code}
                onClick={() => setTrackingCode(code)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs sm:text-sm font-mono transition-colors"
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8">
        {[
          { icon: PackageIcon, title: 'Coleta Rápida', desc: 'Até 30 min' },
          { icon: TruckIcon, title: 'Rastreamento', desc: 'Tempo real' },
          { icon: MapPinIcon, title: 'Cobertura', desc: 'Toda cidade' },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="bg-white rounded-xl p-4 border border-slate-200 text-center"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-50 flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600" />
            </div>
            <p className="font-semibold text-sm sm:text-base text-slate-900">{item.title}</p>
            <p className="text-xs sm:text-sm text-slate-500">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
