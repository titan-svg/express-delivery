import { NextResponse } from 'next/server';
import { getDrivers } from '@/lib/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function GET() {
  await delay(300);

  const drivers = getDrivers();

  return NextResponse.json({ drivers });
}
