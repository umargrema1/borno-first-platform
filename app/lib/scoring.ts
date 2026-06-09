export function readinessStatus(score: number) {
  if (score >= 80) return 'FUNCTIONAL';
  if (score >= 60) return 'PARTIAL';
  if (score >= 40) return 'CRITICAL';
  return 'CRITICAL';
}

export function infrastructureScore(input: {
  buildingCondition: number; roofCondition: number; waterAvailable: boolean;
  toiletAvailable: boolean; electricityAvailable: boolean; solarAvailable: boolean;
  coldChainAvailable: boolean; roadAccessible: boolean; securityCondition: number;
}) {
  let score = 0;
  score += Math.min(input.buildingCondition, 5) * 3;
  score += Math.min(input.roofCondition, 5) * 2;
  score += input.waterAvailable ? 3 : 0;
  score += input.toiletAvailable ? 2 : 0;
  score += input.electricityAvailable || input.solarAvailable ? 3 : 0;
  score += input.coldChainAvailable ? 2 : 0;
  score += input.roadAccessible ? 2 : 0;
  score += Math.min(input.securityCondition, 5) * 0.2;
  return Math.round(Math.min(score, 30));
}

export function calculateReadiness(infraScore: number, healthWorkers = 0, serviceDays = 0, stockOkPercent = 0) {
  const hr = Math.min(20, healthWorkers * 4);
  const service = Math.min(25, Math.round((serviceDays / 30) * 25));
  const supply = Math.min(20, Math.round(stockOkPercent * 20));
  const compliance = 5;
  return Math.round(infraScore + hr + service + supply + compliance);
}
