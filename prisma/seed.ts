import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const lgas = ['MMC', 'Jere', 'Konduga', 'Bama', 'Monguno'];
  for (const name of lgas) {
    const lga = await prisma.lga.upsert({ where: { name }, update: {}, create: { name } });
    await prisma.ward.upsert({ where: { id: `${name.toLowerCase()}-central` }, update: {}, create: { id: `${name.toLowerCase()}-central`, name: `${name} Central`, lgaId: lga.id } });
  }
  const commodities = [
    ['ACT Malaria Drugs', 'Medicines'], ['RDT Kits', 'Diagnostics'], ['ORS/Zinc', 'Medicines'],
    ['Amoxicillin', 'Medicines'], ['Iron/Folic Acid', 'Maternal Health'], ['Oxytocin', 'Maternal Health'],
    ['Gloves', 'Consumables'], ['Syringes', 'Consumables'], ['Vaccines', 'Cold Chain'], ['Nutrition Supplies', 'Nutrition']
  ];
  for (const [name, category] of commodities) {
    await prisma.commodity.upsert({ where: { name }, update: {}, create: { name, category } });
  }
  const mmc = await prisma.lga.findUnique({ where: { name: 'MMC' } });
  const ward = await prisma.ward.findFirst({ where: { lgaId: mmc!.id } });
  await prisma.facility.create({ data: {
    name: 'Mairi PHC', type: 'PHC', community: 'Mairi', latitude: 11.8469, longitude: 13.1571,
    catchmentPopulation: 12000, officerInCharge: 'Officer in Charge', phone: '08000000000',
    lgaId: mmc!.id, wardId: ward!.id, readinessScore: 62, status: 'PARTIAL'
  }}).catch(() => {});
  console.log('Seed completed. Use Prisma Studio or API to view records.');
}
main().finally(() => prisma.$disconnect());
