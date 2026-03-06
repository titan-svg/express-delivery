'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  HomeIcon,
  PackageIcon,
  TruckIcon,
  UsersIcon,
  ChartIcon,
  SearchIcon,
  XMarkIcon,
  LocationArrowIcon,
} from './Icons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Pedidos', href: '/orders', icon: PackageIcon },
  { name: 'Rastreamento', href: '/tracking', icon: LocationArrowIcon },
  { name: 'Entregadores', href: '/driver', icon: TruckIcon },
  { name: 'Administração', href: '/admin', icon: ChartIcon },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
        className="fixed top-0 left-0 z-50 h-full w-64 sm:w-72 bg-slate-900 shadow-2xl lg:translate-x-0 lg:static lg:z-auto"
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                <TruckIcon className="w-5 h-5 sm:w-6 sm:h-6 text-slate-900" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-bold text-white">ExpressGo</h1>
                <p className="text-xs text-slate-400">Entregas Rápidas</p>
              </div>
            </Link>
            <button
              onClick={onClose}
              className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <XMarkIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="p-3 sm:p-4">
            <div className="flex items-center gap-2 px-3 py-2.5 bg-slate-800 rounded-xl">
              <SearchIcon className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar pedido..."
                className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 outline-none"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 sm:px-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className={`relative flex items-center gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-amber-500 bg-slate-800'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeSidebar"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 sm:h-8 bg-amber-500 rounded-r-full"
                    />
                  )}
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Stats Card */}
          <div className="p-3 sm:p-4">
            <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 to-amber-600/10 border border-amber-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-amber-500 flex items-center justify-center">
                  <PackageIcon className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-white">Entregas Hoje</p>
                  <p className="text-xl sm:text-2xl font-bold text-amber-500">156</p>
                </div>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '78%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="bg-amber-500 h-1.5 rounded-full"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">78% da meta diária</p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
