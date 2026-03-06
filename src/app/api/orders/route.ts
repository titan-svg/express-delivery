import { NextResponse } from 'next/server';
import { getOrders, addOrder, getStats } from '@/lib/mockData';
import { Order } from '@/lib/types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET() {
  await delay(300);

  const orders = getOrders();
  const stats = getStats();

  return NextResponse.json({ orders, stats });
}

export async function POST(request: Request) {
  await delay(500);

  const body = await request.json();

  const newOrder: Order = {
    id: Math.random().toString(36).substr(2, 9),
    trackingCode: `EXP-2024-${String(Math.floor(Math.random() * 999999)).padStart(6, '0')}`,
    customerId: body.customerId || 'c-new',
    customerName: body.customerName,
    customerPhone: body.customerPhone,
    package: body.package,
    pickup: body.pickup,
    delivery: body.delivery,
    status: 'pending',
    estimatedDelivery: new Date(Date.now() + 60 * 60000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    price: body.price || 25.00,
    distance: body.distance || 3.5,
    timeline: [
      {
        status: 'pending',
        timestamp: new Date().toISOString(),
        description: 'Pedido criado e aguardando coleta',
      },
    ],
  };

  const order = addOrder(newOrder);

  return NextResponse.json(order, { status: 201 });
}
