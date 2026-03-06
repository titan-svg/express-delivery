'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Driver } from '@/lib/types';
import { StarIcon, PhoneIcon, MotorcycleIcon, CarIcon, VanIcon, BicycleIcon } from './Icons';

interface DriverCardProps {
  driver: Driver;
  index?: number;
}

const vehicleIcons = {
  motorcycle: MotorcycleIcon,
  car: CarIcon,
  van: VanIcon,
  bicycle: BicycleIcon,
};

const vehicleLabels = {
  motorcycle: 'Moto',
  car: 'Carro',
  van: 'Van',
  bicycle: 'Bicicleta',
};

const statusConfig = {
  available: { label: 'Disponível', color: 'bg-emerald-500' },
  busy: { label: 'Em entrega', color: 'bg-amber-500' },
  offline: { label: 'Offline', color: 'bg-slate-400' },
};

export default function DriverCard({ driver, index = 0 }: DriverCardProps) {
  const VehicleIcon = vehicleIcons[driver.vehicle.type];
  const status = statusConfig[driver.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-4 sm:p-5 hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300"
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {driver.avatar ? (
            <Image
              src={driver.avatar}
              alt={driver.name}
              width={48}
              height={48}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover"
            />
          ) : (
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-slate-200 flex items-center justify-center">
              <span className="text-base sm:text-lg font-bold text-slate-500">
                {driver.name.charAt(0)}
              </span>
            </div>
          )}
          <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${status.color}`} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-sm sm:text-base text-slate-900 truncate">{driver.name}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                <StarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">{driver.rating}</span>
                <span className="text-xs text-slate-400">({driver.totalDeliveries} entregas)</span>
              </div>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              driver.status === 'available' ? 'bg-emerald-50 text-emerald-600' :
              driver.status === 'busy' ? 'bg-amber-50 text-amber-600' :
              'bg-slate-100 text-slate-500'
            }`}>
              {status.label}
            </span>
          </div>

          {/* Vehicle */}
          <div className="flex items-center gap-2 mt-3 text-xs sm:text-sm text-slate-500">
            <VehicleIcon className="w-4 h-4" />
            <span>{vehicleLabels[driver.vehicle.type]}</span>
            <span className="text-slate-300">|</span>
            <span>{driver.vehicle.model}</span>
            {driver.vehicle.plate !== 'N/A' && (
              <>
                <span className="text-slate-300">|</span>
                <span className="font-mono text-xs">{driver.vehicle.plate}</span>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mt-3">
            <a
              href={`tel:${driver.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs sm:text-sm font-medium transition-colors"
            >
              <PhoneIcon className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Ligar</span>
            </a>
            <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs sm:text-sm font-medium transition-colors">
              Ver Perfil
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
