export interface CyclePrediction {
  nextPeriodDate: string;
  fertileWindowStart: string;
  fertileWindowEnd: string;
  daysUntilNext: number;
}

/** Returns today's local calendar date as YYYY-MM-DD without UTC shift. */
export function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Returns a calendar date YYYY-MM-DD relative to today (e.g. -30, +3). */
export function getRelativeDate(offsetDays: number): string {
  return addDays(getTodayDateString(), offsetDays);
}

/** Pure calendar-date addition using Date.UTC to avoid timezone drift. */
export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().split('T')[0];
}

/** Pure calendar-date difference in days (dateA - dateB). */
export function diffCalendarDays(dateA: string, dateB: string): number {
  const [yA, mA, dA] = dateA.split('-').map(Number);
  const [yB, mB, dB] = dateB.split('-').map(Number);
  const utcA = Date.UTC(yA, mA - 1, dA);
  const utcB = Date.UTC(yB, mB - 1, dB);
  return Math.round((utcA - utcB) / (1000 * 60 * 60 * 24));
}

export function isValidCalendarDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function calculateCyclePrediction(
  lastPeriodStart: string,
  cycleLength: number
): CyclePrediction | null {
  if (!isValidCalendarDate(lastPeriodStart)) return null;
  const safeCycle = Math.min(45, Math.max(21, Math.round(cycleLength || 28)));
  const nextPeriodDate = addDays(lastPeriodStart, safeCycle);
  const ovulationOffset = Math.max(10, safeCycle - 14);
  const fertileWindowStart = addDays(lastPeriodStart, ovulationOffset - 3);
  const fertileWindowEnd = addDays(lastPeriodStart, ovulationOffset + 1);
  const daysUntilNext = diffCalendarDays(nextPeriodDate, getTodayDateString());

  return {
    nextPeriodDate,
    fertileWindowStart,
    fertileWindowEnd,
    daysUntilNext,
  };
}

export interface PregnancyCalculation {
  isValid: boolean;
  error?: string;
  estimatedDueDate: string;
  gestationalWeeks: number;
  gestationalDays: number;
  trimester: 1 | 2 | 3;
  progressPercent: number;
}

export function calculatePregnancyDetails(
  inputType: 'lmp' | 'edd',
  referenceDate: string
): PregnancyCalculation {
  if (!isValidCalendarDate(referenceDate)) {
    return {
      isValid: false,
      error: 'Please enter a valid calendar date (YYYY-MM-DD).',
      estimatedDueDate: '',
      gestationalWeeks: 0,
      gestationalDays: 0,
      trimester: 1,
      progressPercent: 0,
    };
  }

  const todayStr = getTodayDateString();
  let lmpStr: string;
  let eddStr: string;

  if (inputType === 'lmp') {
    if (diffCalendarDays(referenceDate, todayStr) > 0) {
      return {
        isValid: false,
        error: 'Last menstrual period date cannot be in the future.',
        estimatedDueDate: '',
        gestationalWeeks: 0,
        gestationalDays: 0,
        trimester: 1,
        progressPercent: 0,
      };
    }
    lmpStr = referenceDate;
    eddStr = addDays(referenceDate, 280);
  } else {
    eddStr = referenceDate;
    lmpStr = addDays(referenceDate, -280);
  }

  const diffDays = diffCalendarDays(todayStr, lmpStr);

  if (diffDays < 0 || diffDays > 300) {
    return {
      isValid: false,
      error: 'Entered date is outside the typical 40-week pregnancy range.',
      estimatedDueDate: eddStr,
      gestationalWeeks: 0,
      gestationalDays: 0,
      trimester: 1,
      progressPercent: 0,
    };
  }

  const gestationalWeeks = Math.floor(diffDays / 7);
  const gestationalDays = diffDays % 7;
  const trimester: 1 | 2 | 3 =
    gestationalWeeks < 13 ? 1 : gestationalWeeks < 27 ? 2 : 3;
  const progressPercent = Math.min(100, Math.max(0, Math.round((diffDays / 280) * 100)));

  return {
    isValid: true,
    estimatedDueDate: eddStr,
    gestationalWeeks,
    gestationalDays,
    trimester,
    progressPercent,
  };
}

export function calculateSustainabilityEstimate(
  padsPerCycle: number,
  cyclesPerYear: number,
  switchToReusablePercent: number
) {
  const safePads = Math.min(50, Math.max(0, padsPerCycle || 0));
  const safeCycles = Math.min(20, Math.max(0, cyclesPerYear || 0));
  const safePercent = Math.min(100, Math.max(0, switchToReusablePercent || 0));

  const annualPads = safePads * safeCycles;
  const padsReplaced = Math.round((annualPads * safePercent) / 100);
  // Illustrative assumption: ~3g plastic equivalent per conventional pad
  const plasticReducedGrams = padsReplaced * 3;
  const plasticReducedKg = Number((plasticReducedGrams / 1000).toFixed(2));
  return {
    annualPads,
    padsReplaced,
    plasticReducedGrams,
    plasticReducedKg,
  };
}
