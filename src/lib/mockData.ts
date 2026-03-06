import { Order, Driver, DashboardStats, OrderEvent } from './types';

const createTimeline = (status: Order['status'], createdAt: string): OrderEvent[] => {
  const events: OrderEvent[] = [
    {
      status: 'pending',
      timestamp: createdAt,
      description: 'Pedido criado e aguardando coleta',
    },
  ];

  if (['accepted', 'picked_up', 'in_transit', 'delivered'].includes(status)) {
    events.push({
      status: 'accepted',
      timestamp: new Date(new Date(createdAt).getTime() + 5 * 60000).toISOString(),
      description: 'Entregador aceitou o pedido',
    });
  }

  if (['picked_up', 'in_transit', 'delivered'].includes(status)) {
    events.push({
      status: 'picked_up',
      timestamp: new Date(new Date(createdAt).getTime() + 20 * 60000).toISOString(),
      location: 'Local de coleta',
      description: 'Pacote coletado pelo entregador',
    });
  }

  if (['in_transit', 'delivered'].includes(status)) {
    events.push({
      status: 'in_transit',
      timestamp: new Date(new Date(createdAt).getTime() + 25 * 60000).toISOString(),
      description: 'Pacote em trânsito para o destino',
    });
  }

  if (status === 'delivered') {
    events.push({
      status: 'delivered',
      timestamp: new Date(new Date(createdAt).getTime() + 45 * 60000).toISOString(),
      location: 'Endereço de entrega',
      description: 'Pacote entregue com sucesso',
    });
  }

  return events;
};

export const mockOrders: Order[] = [
  {
    id: '1',
    trackingCode: 'EXP-2024-001847',
    customerId: 'c1',
    customerName: 'Maria Silva',
    customerPhone: '+55 11 99999-1234',
    driverId: 'd1',
    driverName: 'João Santos',
    package: {
      id: 'p1',
      description: 'Documentos importantes',
      weight: 0.5,
      dimensions: { width: 30, height: 22, length: 5 },
      category: 'documents',
    },
    pickup: {
      street: 'Av. Paulista',
      number: '1000',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310-100',
      coordinates: { lat: -23.5629, lng: -46.6544 },
    },
    delivery: {
      street: 'Rua Augusta',
      number: '500',
      complement: 'Sala 302',
      neighborhood: 'Consolação',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01304-001',
      coordinates: { lat: -23.5537, lng: -46.6589 },
    },
    status: 'in_transit',
    estimatedDelivery: new Date(Date.now() + 30 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
    price: 25.90,
    distance: 2.3,
    timeline: [],
  },
  {
    id: '2',
    trackingCode: 'EXP-2024-001846',
    customerId: 'c2',
    customerName: 'Carlos Oliveira',
    customerPhone: '+55 11 98888-5678',
    driverId: 'd2',
    driverName: 'Ana Costa',
    package: {
      id: 'p2',
      description: 'Notebook Dell Inspiron',
      weight: 2.5,
      dimensions: { width: 40, height: 30, length: 10 },
      category: 'electronics',
    },
    pickup: {
      street: 'Rua Haddock Lobo',
      number: '595',
      neighborhood: 'Cerqueira César',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01414-001',
      coordinates: { lat: -23.5612, lng: -46.6687 },
    },
    delivery: {
      street: 'Alameda Santos',
      number: '1200',
      complement: 'Apto 81',
      neighborhood: 'Jardim Paulista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01418-100',
      coordinates: { lat: -23.5667, lng: -46.6544 },
    },
    status: 'picked_up',
    estimatedDelivery: new Date(Date.now() + 45 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
    price: 35.50,
    distance: 3.8,
    timeline: [],
  },
  {
    id: '3',
    trackingCode: 'EXP-2024-001845',
    customerId: 'c3',
    customerName: 'Fernanda Lima',
    customerPhone: '+55 11 97777-9012',
    package: {
      id: 'p3',
      description: 'Roupas para evento',
      weight: 1.2,
      dimensions: { width: 50, height: 40, length: 15 },
      category: 'clothing',
    },
    pickup: {
      street: 'Rua Oscar Freire',
      number: '900',
      neighborhood: 'Jardins',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01426-001',
      coordinates: { lat: -23.5629, lng: -46.6697 },
    },
    delivery: {
      street: 'Av. Brasil',
      number: '1500',
      neighborhood: 'Jardim América',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01430-001',
      coordinates: { lat: -23.5712, lng: -46.6789 },
    },
    status: 'pending',
    estimatedDelivery: new Date(Date.now() + 60 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
    price: 28.00,
    distance: 4.2,
    timeline: [],
  },
  {
    id: '4',
    trackingCode: 'EXP-2024-001844',
    customerId: 'c4',
    customerName: 'Roberto Mendes',
    customerPhone: '+55 11 96666-3456',
    driverId: 'd1',
    driverName: 'João Santos',
    package: {
      id: 'p4',
      description: 'Peças de vidro (frágil)',
      weight: 3.0,
      dimensions: { width: 60, height: 40, length: 20 },
      category: 'fragile',
    },
    pickup: {
      street: 'Rua da Consolação',
      number: '2000',
      neighborhood: 'Consolação',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01302-000',
      coordinates: { lat: -23.5512, lng: -46.6612 },
    },
    delivery: {
      street: 'Av. Rebouças',
      number: '3500',
      neighborhood: 'Pinheiros',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '05401-450',
      coordinates: { lat: -23.5687, lng: -46.6887 },
    },
    status: 'delivered',
    estimatedDelivery: new Date(Date.now() - 30 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 90 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 25 * 60000).toISOString(),
    price: 45.00,
    distance: 5.5,
    timeline: [],
  },
  {
    id: '5',
    trackingCode: 'EXP-2024-001843',
    customerId: 'c5',
    customerName: 'Juliana Pereira',
    customerPhone: '+55 11 95555-7890',
    driverId: 'd3',
    driverName: 'Pedro Almeida',
    package: {
      id: 'p5',
      description: 'Contrato e documentação',
      weight: 0.3,
      dimensions: { width: 25, height: 20, length: 3 },
      category: 'documents',
    },
    pickup: {
      street: 'Av. Faria Lima',
      number: '3000',
      complement: '10º andar',
      neighborhood: 'Itaim Bibi',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04538-132',
      coordinates: { lat: -23.5867, lng: -46.6812 },
    },
    delivery: {
      street: 'Rua Funchal',
      number: '418',
      complement: '35º andar',
      neighborhood: 'Vila Olímpia',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04551-060',
      coordinates: { lat: -23.5945, lng: -46.6889 },
    },
    status: 'delivered',
    estimatedDelivery: new Date(Date.now() - 120 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 180 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 110 * 60000).toISOString(),
    price: 22.00,
    distance: 1.8,
    timeline: [],
  },
  {
    id: '6',
    trackingCode: 'EXP-2024-001842',
    customerId: 'c6',
    customerName: 'André Souza',
    customerPhone: '+55 11 94444-1234',
    driverId: 'd2',
    driverName: 'Ana Costa',
    package: {
      id: 'p6',
      description: 'Câmera fotográfica profissional',
      weight: 1.8,
      dimensions: { width: 35, height: 25, length: 20 },
      category: 'electronics',
    },
    pickup: {
      street: 'Rua Pamplona',
      number: '1200',
      neighborhood: 'Jardim Paulista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01405-001',
      coordinates: { lat: -23.5712, lng: -46.6545 },
    },
    delivery: {
      street: 'Av. Brigadeiro Luís Antônio',
      number: '2500',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01402-000',
      coordinates: { lat: -23.5612, lng: -46.6489 },
    },
    status: 'accepted',
    estimatedDelivery: new Date(Date.now() + 50 * 60000).toISOString(),
    createdAt: new Date(Date.now() - 10 * 60000).toISOString(),
    updatedAt: new Date().toISOString(),
    price: 32.00,
    distance: 2.9,
    timeline: [],
  },
];

// Add timelines to orders
mockOrders.forEach(order => {
  order.timeline = createTimeline(order.status, order.createdAt);
});

export const mockDrivers: Driver[] = [
  {
    id: 'd1',
    name: 'João Santos',
    email: 'joao.santos@email.com',
    phone: '+55 11 99111-2222',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    vehicle: {
      type: 'motorcycle',
      plate: 'ABC-1234',
      model: 'Honda CG 160',
    },
    rating: 4.8,
    totalDeliveries: 1247,
    status: 'busy',
    currentLocation: { lat: -23.5589, lng: -46.6578 },
  },
  {
    id: 'd2',
    name: 'Ana Costa',
    email: 'ana.costa@email.com',
    phone: '+55 11 99222-3333',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    vehicle: {
      type: 'motorcycle',
      plate: 'DEF-5678',
      model: 'Yamaha Fazer 250',
    },
    rating: 4.9,
    totalDeliveries: 892,
    status: 'busy',
    currentLocation: { lat: -23.5645, lng: -46.6623 },
  },
  {
    id: 'd3',
    name: 'Pedro Almeida',
    email: 'pedro.almeida@email.com',
    phone: '+55 11 99333-4444',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    vehicle: {
      type: 'car',
      plate: 'GHI-9012',
      model: 'Fiat Argo',
    },
    rating: 4.7,
    totalDeliveries: 534,
    status: 'available',
    currentLocation: { lat: -23.5723, lng: -46.6712 },
  },
  {
    id: 'd4',
    name: 'Carla Rodrigues',
    email: 'carla.rodrigues@email.com',
    phone: '+55 11 99444-5555',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    vehicle: {
      type: 'van',
      plate: 'JKL-3456',
      model: 'Fiat Fiorino',
    },
    rating: 4.6,
    totalDeliveries: 423,
    status: 'available',
    currentLocation: { lat: -23.5534, lng: -46.6834 },
  },
  {
    id: 'd5',
    name: 'Lucas Ferreira',
    email: 'lucas.ferreira@email.com',
    phone: '+55 11 99555-6666',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    vehicle: {
      type: 'bicycle',
      plate: 'N/A',
      model: 'Caloi Elite',
    },
    rating: 4.5,
    totalDeliveries: 234,
    status: 'offline',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalOrders: 1847,
  pendingOrders: 12,
  inTransitOrders: 28,
  deliveredToday: 156,
  activeDrivers: 18,
  totalDrivers: 25,
  revenue: 12450.80,
  avgDeliveryTime: 35,
};

// In-memory store
let ordersStore = [...mockOrders];
let driversStore = [...mockDrivers];

export const getOrders = () => ordersStore;
export const getOrder = (id: string) => ordersStore.find(o => o.id === id);
export const getOrderByTracking = (code: string) => ordersStore.find(o => o.trackingCode === code);
export const addOrder = (order: Order) => {
  ordersStore = [order, ...ordersStore];
  return order;
};
export const updateOrder = (id: string, updates: Partial<Order>) => {
  ordersStore = ordersStore.map(o => o.id === id ? { ...o, ...updates, updatedAt: new Date().toISOString() } : o);
  return ordersStore.find(o => o.id === id);
};

export const getDrivers = () => driversStore;
export const getDriver = (id: string) => driversStore.find(d => d.id === id);
export const updateDriver = (id: string, updates: Partial<Driver>) => {
  driversStore = driversStore.map(d => d.id === id ? { ...d, ...updates } : d);
  return driversStore.find(d => d.id === id);
};

export const getStats = (): DashboardStats => {
  const today = new Date().toDateString();
  const deliveredToday = ordersStore.filter(o =>
    o.status === 'delivered' && new Date(o.updatedAt).toDateString() === today
  ).length;

  return {
    totalOrders: ordersStore.length,
    pendingOrders: ordersStore.filter(o => o.status === 'pending').length,
    inTransitOrders: ordersStore.filter(o => ['accepted', 'picked_up', 'in_transit'].includes(o.status)).length,
    deliveredToday: deliveredToday || mockDashboardStats.deliveredToday,
    activeDrivers: driversStore.filter(d => d.status !== 'offline').length,
    totalDrivers: driversStore.length,
    revenue: mockDashboardStats.revenue,
    avgDeliveryTime: mockDashboardStats.avgDeliveryTime,
  };
};
