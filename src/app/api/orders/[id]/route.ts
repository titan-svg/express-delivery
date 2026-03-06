import { NextResponse } from 'next/server';
import { getOrder, updateOrder, getOrderByTracking } from '@/lib/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(300);

  const { id } = await params;

  // Try to find by ID first, then by tracking code
  let order = getOrder(id);
  if (!order) {
    order = getOrderByTracking(id);
  }

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({ order });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  await delay(300);

  const { id } = await params;
  const body = await request.json();

  const order = updateOrder(id, body);

  if (!order) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 });
  }

  return NextResponse.json({ order });
}
