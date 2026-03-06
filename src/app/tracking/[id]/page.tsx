'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import TrackingTimeline from '@/components/TrackingTimeline';
import { Order, Driver } from '@/lib/types';
import {
  ArrowRightIcon,
  MapPinIcon,
  PhoneIcon,
  PackageIcon,
  ClockIcon,
  TruckIcon,
  StarIcon,
} from '@/components/Icons';

const categoryLabels: Record<string, string> = {
  documents: 'Documentos',
  electronics: 'Eletrônicos',
  clothing: 'Vestuário',
  fragile: 'Frágil',
  other: 'Outros',
};

export default function TrackingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [driver, setDriver] = useState<Driver | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const orderRes = await fetch(`/api/orders/${id}`);
        if (!orderRes.ok) {
          router.push('/tracking');
          return;
        }
        const orderData = await orderRes.json();
        setOrder(orderData.order);

        if (orderData.order.driverId) {
          const driversRes = await fetch('/api/drivers');
          const driversData = await driversRes.json();
          const foundDriver = driversData.drivers.find((d: Driver) => d.id === orderData.order.driverId);
          setDriver(foundDriver || null);
        }
      } catch (error) {
        console.error('Error:', error);
        router.push('/tracking');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id, router]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <div className="animate-shimmer h-8 w-48 rounded mb-4" />
          <div className="animate-shimmer h-4 w-32 rounded" />
        </div>
        <div className="bg-white rounded-2xl p-6 border border-slate-200">
          <div className="space-y-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <div className="animate-shimmer w-10 h-10 rounded-full" />
                <div className="flex-1">
                  <div className="animate-shimmer h-5 w-32 rounded mb-2" />
                  <div className="animate-shimmer h-4 w-48 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
        <Link href="/tracking" className="hover:text-amber-600 transition-colors">
          Rastreamento
        </Link>
        <ArrowRightIcon className="w-3 h-3 sm:w-4 sm:h-4" />
        <span className="text-slate-900 font-medium">{order.trackingCode}</span>
      </div>

      {/* Status Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl sm:rounded-2xl p-4 sm:p-6 ${
          order.status === 'delivered'
            ? 'bg-emerald-500'
            : order.status === 'in_transit'
            ? 'bg-amber-500'
            : 'bg-slate-900'
        } text-white`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-white/80 text-xs sm:text-sm mb-1">Status do Pedido</p>
            <h2 className="text-xl sm:text-2xl font-bold">
              {order.status === 'delivered' && 'Entregue!'}
              {order.status === 'in_transit' && 'Em Trânsito'}
              {order.status === 'picked_up' && 'Coletado'}
              {order.status === 'accepted' && 'Aceito pelo Entregador'}
              {order.status === 'pending' && 'Aguardando Coleta'}
            </h2>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-white/80 text-xs sm:text-sm">Código</p>
            <p className="font-mono font-bold text-base sm:text-lg">{order.trackingCode}</p>
          </div>
        </div>
      </motion.div>

      {/* Driver Info */}
      {driver && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200"
        >
          <h3 className="text-sm font-semibold text-slate-500 mb-3 sm:mb-4">Entregador</h3>
          <div className="flex items-center gap-3 sm:gap-4">
            {driver.avatar ? (
              <Image
                src={driver.avatar}
                alt={driver.name}
                width={56}
                height={56}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover"
              />
            ) : (
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-200 flex items-center justify-center">
                <span className="text-lg sm:text-xl font-bold text-slate-500">{driver.name.charAt(0)}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-base sm:text-lg text-slate-900">{driver.name}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <StarIcon className="w-4 h-4 text-amber-500" />
                <span className="text-sm text-slate-600">{driver.rating}</span>
                <span className="text-slate-300">|</span>
                <TruckIcon className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-600">{driver.vehicle.model}</span>
              </div>
            </div>
            <a
              href={`tel:${driver.phone}`}
              className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition-colors"
            >
              <PhoneIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
        </motion.div>
      )}

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200"
      >
        <h3 className="text-sm font-semibold text-slate-500 mb-4 sm:mb-6">Histórico</h3>
        <TrackingTimeline events={order.timeline} currentStatus={order.status} />
      </motion.div>

      {/* Order Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-slate-200"
      >
        <h3 className="text-sm font-semibold text-slate-500 mb-4 sm:mb-6">Detalhes do Pedido</h3>

        {/* Package */}
        <div className="flex items-start gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-slate-100">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-slate-900 flex items-center justify-center">
            <PackageIcon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-500" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm sm:text-base text-slate-900">{order.package.description}</p>
            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs sm:text-sm text-slate-500">
              <span className="px-2 py-0.5 bg-slate-100 rounded-full">
                {categoryLabels[order.package.category]}
              </span>
              <span>{order.package.weight} kg</span>
              <span className="text-slate-300">|</span>
              <span>{order.distance} km</span>
            </div>
          </div>
          <p className="font-bold text-base sm:text-lg text-slate-900">
            R$ {order.price.toFixed(2)}
          </p>
        </div>

        {/* Addresses */}
        <div className="pt-4 sm:pt-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-400">Coleta</p>
              <p className="text-sm sm:text-base text-slate-900">
                {order.pickup.street}, {order.pickup.number}
                {order.pickup.complement && ` - ${order.pickup.complement}`}
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                {order.pickup.neighborhood}, {order.pickup.city} - {order.pickup.state}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
              <MapPinIcon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm text-slate-400">Entrega</p>
              <p className="text-sm sm:text-base text-slate-900">
                {order.delivery.street}, {order.delivery.number}
                {order.delivery.complement && ` - ${order.delivery.complement}`}
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                {order.delivery.neighborhood}, {order.delivery.city} - {order.delivery.state}
              </p>
            </div>
          </div>
        </div>

        {/* Customer */}
        <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs sm:text-sm text-slate-400">Cliente</p>
            <p className="text-sm sm:text-base font-medium text-slate-900">{order.customerName}</p>
          </div>
          <a
            href={`tel:${order.customerPhone}`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors"
          >
            <PhoneIcon className="w-4 h-4" />
            {order.customerPhone}
          </a>
        </div>
      </motion.div>
    </div>
  );
}
