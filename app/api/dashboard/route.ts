import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET() {
  const facilities = await prisma.facility.findMany({ include: { lga: true, ward: true } });
  const stocks = await prisma.stockRecord.findMany();
  return NextResponse.json({
    totalFacilities: facilities.length,
    functional: facilities.filter(f => f.status === 'FUNCTIONAL').length,
    partial: facilities.filter(f => f.status === 'PARTIAL').length,
    critical: facilities.filter(f => f.status === 'CRITICAL').length,
    noData: facilities.filter(f => f.status === 'NO_DATA').length,
    stockouts: stocks.filter(s => s.status === 'STOCKED_OUT').length,
    lowStock: stocks.filter(s => s.status === 'LOW_STOCK').length,
    avgReadiness: facilities.length ? Math.round(facilities.reduce((a, f) => a + f.readinessScore, 0) / facilities.length) : 0,
    facilities
  });
}
