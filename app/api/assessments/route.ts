import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';
import { calculateReadiness, infrastructureScore, readinessStatus } from '@/app/lib/scoring';

export async function POST(req: Request) {
  const body = await req.json();
  const assessment = await prisma.infrastructureAssessment.create({ data: body });
  const infra = infrastructureScore(body);
  const latestService = await prisma.serviceReport.findFirst({ where: { facilityId: body.facilityId }, orderBy: { reportingMonth: 'desc' } });
  const stocks = await prisma.stockRecord.findMany({ where: { facilityId: body.facilityId } });
  const ok = stocks.length ? stocks.filter(s => s.quantityAvailable >= s.minimumThreshold).length / stocks.length : 0;
  const readinessScore = calculateReadiness(infra, latestService?.healthWorkersPresent ?? 0, latestService?.daysOpened ?? 0, ok);
  await prisma.facility.update({ where: { id: body.facilityId }, data: { readinessScore, status: readinessStatus(readinessScore) as any } });
  return NextResponse.json(assessment, { status: 201 });
}
