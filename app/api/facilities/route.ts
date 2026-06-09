import { NextResponse } from 'next/server';
import { prisma } from '@/app/lib/prisma';

export async function GET() {
  const facilities = await prisma.facility.findMany({ include: { lga: true, ward: true }, orderBy: { createdAt: 'desc' } });
  return NextResponse.json(facilities);
}

export async function POST(req: Request) {
  const body = await req.json();
  const facility = await prisma.facility.create({ data: body });
  return NextResponse.json(facility, { status: 201 });
}
