'use client';

import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { OrderEvent } from '@/lib/types';
import { CheckCircleIcon, ClockIcon, MapPinIcon, PackageIcon, TruckIcon } from './Icons';

interface TrackingTimelineProps {
  events: OrderEvent[];
  currentStatus: string;
}

const statusIcons: Record<string, typeof ClockIcon> = {
  pending: ClockIcon,
  accepted: TruckIcon,
  picked_up: PackageIcon,
  in_transit: TruckIcon,
  delivered: CheckCircleIcon,
};

const statusLabels: Record<string, string> = {
  pending: 'Pedido Criado',
  accepted: 'Entregador Aceito',
  picked_up: 'Coletado',
  in_transit: 'Em Trânsito',
  delivered: 'Entregue',
};

export default function TrackingTimeline({ events, currentStatus }: TrackingTimelineProps) {
  return (
    <div className="relative">
      {events.map((event, index) => {
        const Icon = statusIcons[event.status] || ClockIcon;
        const isLast = index === events.length - 1;
        const isCompleted = !isLast || currentStatus === 'delivered';

        return (
          <motion.div
            key={`${event.status}-${index}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-3 sm:gap-4 pb-6 sm:pb-8 last:pb-0"
          >
            {/* Line */}
            {!isLast && (
              <div className="absolute left-4 sm:left-5 top-10 sm:top-12 w-0.5 h-[calc(100%-2.5rem)] sm:h-[calc(100%-3rem)] bg-slate-200">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: isCompleted ? '100%' : '0%' }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="w-full bg-amber-500"
                />
              </div>
            )}

            {/* Icon */}
            <div className={`relative z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
              isCompleted
                ? 'bg-amber-500 text-white'
                : 'bg-slate-100 text-slate-400'
            }`}>
              <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0 pt-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <h4 className={`font-semibold text-sm sm:text-base ${
                  isCompleted ? 'text-slate-900' : 'text-slate-400'
                }`}>
                  {statusLabels[event.status] || event.status}
                </h4>
                <time className="text-xs text-slate-400">
                  {format(new Date(event.timestamp), "dd MMM, HH:mm", { locale: ptBR })}
                </time>
              </div>
              <p className={`text-xs sm:text-sm mt-1 ${
                isCompleted ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {event.description}
              </p>
              {event.location && (
                <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                  <MapPinIcon className="w-3 h-3" />
                  {event.location}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
