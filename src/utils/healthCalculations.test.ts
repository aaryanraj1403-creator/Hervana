import { describe, it, expect } from 'vitest';
import {
  addDays,
  calculateCyclePrediction,
  calculatePregnancyDetails,
  calculateSustainabilityEstimate,
  diffCalendarDays,
  getRelativeDate,
  isValidCalendarDate,
} from './healthCalculations';
import { localSakhiAdapter } from '../data/sakhiKnowledge';

describe('Hervana Health & Sustainability Calculations', () => {
  it('performs pure calendar-date arithmetic without timezone drift', () => {
    expect(addDays('2026-11-01', 28)).toBe('2026-11-29');
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
    expect(diffCalendarDays('2026-11-29', '2026-11-01')).toBe(28);
  });

  it('validates calendar dates and rejects invalid dates like Feb 30', () => {
    expect(isValidCalendarDate('2026-02-30')).toBe(false);
    expect(isValidCalendarDate('2026-11-15')).toBe(true);
    expect(calculateCyclePrediction('invalid-date', 28)).toBeNull();
  });

  it('calculates next period date and fertile window accurately', () => {
    const res = calculateCyclePrediction('2026-11-01', 28);
    expect(res).not.toBeNull();
    expect(res?.nextPeriodDate).toBe('2026-11-29');
    expect(res?.fertileWindowStart).toBe('2026-11-12');
    expect(res?.fertileWindowEnd).toBe('2026-11-16');
  });

  it('calculates pregnancy details from LMP and EDD accurately', () => {
    const lmp = getRelativeDate(-140); // exactly 20 weeks ago
    const res = calculatePregnancyDetails('lmp', lmp);
    expect(res.isValid).toBe(true);
    expect(res.gestationalWeeks).toBe(20);
    expect(res.gestationalDays).toBe(0);
    expect(res.trimester).toBe(2);
    expect(res.estimatedDueDate).toBe(addDays(lmp, 280));
  });

  it('rejects future LMP dates and out-of-range pregnancy dates', () => {
    const future = calculatePregnancyDetails('lmp', '2099-01-01');
    expect(future.isValid).toBe(false);
    expect(future.error).toContain('future');

    const tooOld = calculatePregnancyDetails('lmp', getRelativeDate(-350));
    expect(tooOld.isValid).toBe(false);
  });

  it('calculates sustainability plastic reduction estimate with bounds', () => {
    const res = calculateSustainabilityEstimate(10, 12, 50);
    expect(res.annualPads).toBe(120);
    expect(res.padsReplaced).toBe(60);
    expect(res.plasticReducedGrams).toBe(180);
  });
});

describe('Hervana Sakhi Bilingual & Safety Engine', () => {
  it('triggers urgent medical care for English, Hinglish, and spelling variations', async () => {
    const en = await localSakhiAdapter.generateResponse('I have severe bleading and passed out', 'en');
    expect(en.isEmergency).toBe(true);
    expect(en.text).toContain('Urgent Medical Attention');

    const hinglish = await localSakhiAdapter.generateResponse('Mujhe bahut jyada khoon aur chakkar aa raha hai', 'hi');
    expect(hinglish.isEmergency).toBe(true);
  });

  it('supports English and Hindi educational responses with sources', async () => {
    const hi = await localSakhiAdapter.generateResponse('PCOS के लक्षण क्या हैं?', 'hi');
    expect(hi.isEmergency).toBe(false);
    expect(hi.text).toContain('PCOS');
    expect(hi.sources?.length).toBeGreaterThan(0);
  });

  it('provides safe fallback for unsupported medical questions', async () => {
    const res = await localSakhiAdapter.generateResponse('What dosage of metformin should I take?', 'en');
    expect(res.isEmergency).toBe(false);
    expect(res.showBookingCta).toBe(true);
    expect(res.text).toContain('cannot answer this specific medical question');
  });
});
