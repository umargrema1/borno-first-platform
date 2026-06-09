import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

function getStatus(quantity: number, threshold: number, expiryDate?: string) {
  if (expiryDate && new Date(expiryDate) < new Date()) return 'EXPIRED';
  if (quantity <= 0) return 'STOCKED_OUT';
  if (quantity < threshold) return 'LOW_STOCK';
  return 'AVAILABLE';
}

export async function GET() {
  const stocks = await prisma.stockRecord.findMany({ include: { facility: true, commodity: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(stocks);
}

export async function POST(req: Request) {
  const body = await req.json();
  const status = getStatus(body.quantityAvailable, body.minimumThreshold, body.expiryDate);
  const record = await prisma.stockRecord.create({ data: { ...body, status } });
  return NextResponse.json(record, { status: 201 });
}
