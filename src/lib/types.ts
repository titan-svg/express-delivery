export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'driver' | 'admin';
  avatar?: string;
}

export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface Package {
  id: string;
  description: string;
  weight: number;
  dimensions: {
    width: number;
    height: number;
    length: number;
  };
  category: 'documents' | 'electronics' | 'clothing' | 'fragile' | 'other';
}

export interface Order {
  id: string;
  trackingCode: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  driverId?: string;
  driverName?: string;
  package: Package;
  pickup: Address;
  delivery: Address;
  status: 'pending' | 'accepted' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';
  estimatedDelivery: string;
  createdAt: string;
  updatedAt: string;
  price: number;
  distance: number;
  timeline: OrderEvent[];
}

export interface OrderEvent {
  status: string;
  timestamp: string;
  location?: string;
  description: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  vehicle: {
    type: 'motorcycle' | 'car' | 'van' | 'bicycle';
    plate: string;
    model: string;
  };
  rating: number;
  totalDeliveries: number;
  status: 'available' | 'busy' | 'offline';
  currentLocation?: {
    lat: number;
    lng: number;
  };
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  inTransitOrders: number;
  deliveredToday: number;
  activeDrivers: number;
  totalDrivers: number;
  revenue: number;
  avgDeliveryTime: number;
}
