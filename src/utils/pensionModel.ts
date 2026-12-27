export type ScenarioMode = 'volledig' | 'deeltijd' | 'rvu';

export interface PensionInputs {
  currentAge: number;
  stopAge: number;
  aowAge: number;
  careerStartAge: number;
  scenario: ScenarioMode;
  monthlyBudget: number;
  currentBuffer: number;
  partTimeDays: number; // 1–4 dagen bij deeltijd
}

export interface PensionResult {
  yearsToStop: number;
  bridgeYears: number;
  aowYearsRemainingTo75: number;
  vitalYearsBefore75: number;
  extraVitalDaysWon: number;
  extraFreeHoursWon: number;
  grossBridgeNeeded: number;
  rvuContribution: number;
  partTimeIncomeCovered: number;
  netBridgeNeeded: number;
  bufferGap: number;
  coveragePercent: number;
  monthlyNeededFromBuffer: number;
  workPercent: number;
  bridgePercent: number;
  freedomPercent: number;
  nowPercent: number;
  timelineStartAge: number;
  timelineEndAge: number;
  estimatedMonthlyAowTradeoff: number;
}

const HEALTHY_HORIZON_AGE = 75;
const ESTIMATED_RVU_ANNUAL_NET = 18500; // Indicatieve netto RVU-bijdrage/uitkering per jaar (max 3 jaar)
const WORK_HOURS_PER_DAY = 8;
const WORK_WEEKS_PER_YEAR = 46;

export function estimateAowAge(currentAge: number): number {
  if (currentAge >= 62) return 67;
  if (currentAge >= 52) return 67.25;
  if (currentAge >= 42) return 68;
  return 69;
}

export function calculatePensionScenario(inputs: PensionInputs): PensionResult {
  const timelineStartAge = Math.max(16, Math.min(inputs.careerStartAge, inputs.currentAge));
  const timelineEndAge = 84;
  const totalSpan = Math.max(1, timelineEndAge - timelineStartAge);

  const safeStopAge = Math.max(inputs.currentAge, Math.min(inputs.stopAge, inputs.aowAge));
  const yearsToStop = Math.max(0, safeStopAge - inputs.currentAge);
  const bridgeYears = Math.max(0, inputs.aowAge - safeStopAge);
  const aowYearsRemainingTo75 = Math.max(0, HEALTHY_HORIZON_AGE - inputs.aowAge);

  // Vrijheidsuren/dagen gewonnen vóór 75 jaar door eerder stoppen of deeltijd
  const freeFraction =
    inputs.scenario === 'deeltijd'
      ? Math.max(0.2, (5 - inputs.partTimeDays) / 5)
      : 1;

  const extraVitalDaysWon = Math.round(bridgeYears * WORK_WEEKS_PER_YEAR * 5 * freeFraction);
  const extraFreeHoursWon = extraVitalDaysWon * WORK_HOURS_PER_DAY;
  const vitalYearsBefore75 = Number((aowYearsRemainingTo75 + bridgeYears * freeFraction).toFixed(1));

  const grossBridgeNeeded = Math.round(bridgeYears * 12 * inputs.monthlyBudget);

  // RVU helpt maximaal 3 jaar vóór AOW-leeftijd (indicatief)
  const rvuEligibleYears = inputs.scenario === 'rvu' ? Math.min(3, bridgeYears) : 0;
  const rvuContribution = Math.round(rvuEligibleYears * ESTIMATED_RVU_ANNUAL_NET);

  // Deeltijd werkt nog door tijdens brugperiode en dekt deel van het maandbudget
  const partTimeCoverageRatio =
    inputs.scenario === 'deeltijd'
      ? Math.min(0.88, (inputs.partTimeDays / 5) * 0.96)
      : 0;
  const partTimeIncomeCovered = Math.round(grossBridgeNeeded * partTimeCoverageRatio);

  const netBridgeNeeded = Math.max(0, grossBridgeNeeded - rvuContribution - partTimeIncomeCovered);
  const bufferGap = Math.max(0, netBridgeNeeded - inputs.currentBuffer);
  const coveragePercent =
    netBridgeNeeded === 0
      ? 100
      : Math.min(100, Math.round((inputs.currentBuffer / netBridgeNeeded) * 100));

  const monthlyNeededFromBuffer =
    bridgeYears > 0 ? Math.round(netBridgeNeeded / (bridgeYears * 12)) : 0;

  // Indicatieve ruwe daling van aanvullend pensioen als je korter opbouwt
  const estimatedMonthlyAowTradeoff = Math.round(
    bridgeYears * (inputs.scenario === 'deeltijd' ? 55 : 115)
  );

  const workYears = Math.max(0, safeStopAge - timelineStartAge);
  const freedomYears = Math.max(0, timelineEndAge - inputs.aowAge);

  const workPercent = (workYears / totalSpan) * 100;
  const bridgePercent = (bridgeYears / totalSpan) * 100;
  const freedomPercent = (freedomYears / totalSpan) * 100;
  const nowPercent = Math.max(
    0,
    Math.min(100, ((inputs.currentAge - timelineStartAge) / totalSpan) * 100)
  );

  return {
    yearsToStop,
    bridgeYears: Number(bridgeYears.toFixed(2)),
    aowYearsRemainingTo75: Number(aowYearsRemainingTo75.toFixed(1)),
    vitalYearsBefore75,
    extraVitalDaysWon,
    extraFreeHoursWon,
    grossBridgeNeeded,
    rvuContribution,
    partTimeIncomeCovered,
    netBridgeNeeded,
    bufferGap,
    coveragePercent,
    monthlyNeededFromBuffer,
    workPercent,
    bridgePercent,
    freedomPercent,
    nowPercent,
    timelineStartAge,
    timelineEndAge,
    estimatedMonthlyAowTradeoff,
  };
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('nl-NL', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat('nl-NL').format(amount);
}
