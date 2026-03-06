'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Order } from '@/lib/types';
import {
  PackageIcon,
  MapPinIcon,
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  EyeIcon,
} from './Icons';

interface OrderCardProps {
  order: Order;
  index?: number;
}

const statusConfig: Record<Order['status'], { label: string; color: string; bg: string; icon: typeof ClockIcon }> = {
  pending: { label: 'Pendente', color: 'text-amber-600', bg: 'bg-amber-50', icon: ClockIcon },
  accepted: { label: 'Aceito', color: 'text-blue-600', bg: 'bg-blue-50', icon: TruckIcon },
  picked_up: { label: 'Coletado', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: PackageIcon },
  in_transit: { label: 'Em Trânsito', color: 'text-purple-600', bg: 'bg-purple-50', icon: TruckIcon },
  delivered: { label: 'Entregue', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: CheckCircleIcon },
  cancelled: { label: 'Cancelado', color: 'text-red-600', bg: 'bg-red-50', icon: ClockIcon },
};

const categoryLabels: Record<string, string> = {
  documents: 'Documentos',
  electronics: 'Eletrônicos',
  clothing: 'Vestuário',
  fragile: 'Frágil',
  other: 'Outros',
};

export default function OrderCard({ order, index = 0 }: OrderCardProps) {
  const status = statusConfig[order.status];
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="group bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-3 sm:p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
        {/* Icon */}
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0 self-start">
          <PackageIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-sm sm:text-base text-slate-900">
                  {order.trackingCode}
                </h3>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                  <StatusIcon className="w-3 h-3" />
                  {status.label}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {order.package.description}
              </p>
            </div>
            <span className="text-base sm:text-lg font-bold text-slate-900 whitespace-nowrap">
              R$ {order.price.toFixed(2)}
            </span>
          </div>

          {/* Addresses */}
          <div className="mt-3 space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">Coleta</p>
                <p className="text-xs sm:text-sm text-slate-700 truncate">
                  {order.pickup.street}, {order.pickup.number} - {order.pickup.neighborhood}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPinIcon className="w-3 h-3 text-amber-600" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-400">Entrega</p>
                <p className="text-xs sm:text-sm text-slate-700 truncate">
                  {order.delivery.street}, {order.delivery.number} - {order.delivery.neighborhood}
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 mt-4 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <ClockIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                {order.distance} km
              </span>
              <span className="px-2 py-0.5 bg-slate-100 rounded-full text-xs">
                {categoryLabels[order.package.category]}
              </span>
              {order.driverName && (
                <span className="hidden xs:flex items-center gap-1">
                  <TruckIcon className="w-3.5 h-3.5" />
                  {order.driverName}
                </span>
              )}
            </div>
            <Link
              href={`/tracking/${order.id}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors"
            >
              <EyeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Detalhes</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
