# Borno PHC Pulse

A ready-to-use MVP web dashboard for tracking Primary Health Care facility infrastructure, service delivery and supply chain in Borno State.

## Features

- Facility registry by LGA, ward and GPS location
- Infrastructure assessment API
- Service-readiness scoring engine
- Supply chain stock status API
- Dashboard KPIs
- Facility status: Functional, Partial, Critical, No Data
- SQLite for local development; can be switched to PostgreSQL/PostGIS for production

## Run Locally

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

Open:

```text
http://localhost:3000
```

## Important Seed IDs

After seeding, run:

```bash
npx prisma studio
```

Use the generated LGA and Ward IDs when registering a facility from the form.

## API Endpoints

### Dashboard

```http
GET /api/dashboard
```

### Facilities

```http
GET /api/facilities
POST /api/facilities
```

Facility POST body:

```json
{
  "name": "Mairi PHC",
  "type": "PHC",
  "community": "Mairi",
  "latitude": 11.8469,
  "longitude": 13.1571,
  "catchmentPopulation": 12000,
  "officerInCharge": "Officer Name",
  "phone": "08000000000",
  "lgaId": "paste-lga-id",
  "wardId": "paste-ward-id"
}
```

### Infrastructure Assessment

```http
POST /api/assessments
```

```json
{
  "facilityId": "paste-facility-id",
  "buildingCondition": 4,
  "roofCondition": 3,
  "waterAvailable": true,
  "toiletAvailable": true,
  "electricityAvailable": false,
  "solarAvailable": true,
  "coldChainAvailable": true,
  "roadAccessible": true,
  "securityCondition": 4,
  "remarks": "Needs minor roof repair"
}
```

### Stock Records

```http
GET /api/stocks
POST /api/stocks
```

```json
{
  "facilityId": "paste-facility-id",
  "commodityId": "paste-commodity-id",
  "quantityAvailable": 5,
  "minimumThreshold": 10,
  "expiryDate": "2026-12-31T00:00:00.000Z"
}
```

## Production Upgrade

For production, change Prisma datasource to PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
  url = env("DATABASE_URL")
}
```

Recommended deployment:

- Frontend/backend: Vercel or VPS
- Database: PostgreSQL
- Storage: Cloudflare R2 or S3
- Maps: Leaflet + OpenStreetMap
- Authentication: NextAuth or Laravel Sanctum depending on final architecture

## Suggested Next Development Sprint

1. Add authentication and role-based access.
2. Add service delivery form.
3. Add GIS map page.
4. Add PDF/Excel export.
5. Add WhatsApp/SMS alerts.
6. Build offline mobile data collection version.
