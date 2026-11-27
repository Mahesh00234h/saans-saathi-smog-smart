import { describe, expect, it } from 'vitest';
import { category, defaults, getImpact, routine, validateSettings, assistantReply } from './air-quality';
describe('Indian AQI bands', () => {
  it.each([[0,'Good'],[50,'Good'],[51,'Satisfactory'],[100,'Satisfactory'],[101,'Moderate'],[200,'Moderate'],[201,'Poor'],[300,'Poor'],[301,'Very Poor'],[400,'Very Poor'],[401,'Severe'],[500,'Severe']])('classifies %s as %s', (n, expected) => expect(category(Number(n))).toBe(expected));
});
describe('safe local profile and impact', () => {
  it('starts with the Pune demo profile', () => { expect(defaults.location).toBe('Pune, Maharashtra'); expect(defaults.lifestyle).toBe('Family with children'); });
  it('limits entered AQI to 0–500', () => { expect(validateSettings({aqi: 600}).aqi).toBe(500); expect(validateSettings({aqi: -1}).aqi).toBe(0); });
  it('uses the disclosed transport calculation and reacts to the toggle', () => { expect(getImpact(defaults).total).toBe(100 * (0.18 - 0.06)); expect(getImpact({...defaults, transport:false}).total).toBe(0); });
  it('uses a two-person carpool if transit is unavailable', () => expect(getImpact({...defaults, transit:false}).transport).toBe(9));
  it('adds only enabled actions', () => expect(getImpact({...defaults, errands:true, energy:true}).total).toBe(16.8));
  it('never proposes active outdoor travel during severe AQI', () => { for (const lifestyle of ['Family with children','Student','Office commuter','Senior citizen'] as const) { const plan = routine({...defaults, aqi: 450, lifestyle}); expect(plan[1]?.text).toContain('Do not walk or cycle outdoors'); } });
  it('reduces strenuous outdoor exercise above 200', () => expect(routine({...defaults,aqi:201})[0]?.text).toContain('Keep exercise indoors'));
  it('keeps severe assistant guidance safe', () => expect(assistantReply('help', {...defaults, aqi:450})).toContain('do not walk or cycle outdoors'));
});
