export const lifestyles = ['Family with children', 'Student', 'Office commuter', 'Senior citizen'] as const;
export type Lifestyle = typeof lifestyles[number];
export interface Settings { location: string; lifestyle: Lifestyle; aqi: number; budget: boolean; sensitive: boolean; transit: boolean; transport: boolean; errands: boolean; energy: boolean }
export const defaults: Settings = { location: 'Pune, Maharashtra', lifestyle: 'Family with children', aqi: 276, budget: true, sensitive: false, transit: true, transport: true, errands: false, energy: false };
export function category(aqi: number) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 200) return 'Moderate';
  if (aqi <= 300) return 'Poor';
  if (aqi <= 400) return 'Very Poor';
  return 'Severe';
}
export function validateSettings(value: unknown): Settings {
  if (!value || typeof value !== 'object') return { ...defaults };
  const s = value as Record<string, unknown>;
  return { location: typeof s['location'] === 'string' && s['location'].trim() ? s['location'].slice(0, 100) : defaults.location,
    lifestyle: lifestyles.includes(s['lifestyle'] as Lifestyle) ? s['lifestyle'] as Lifestyle : defaults.lifestyle,
    aqi: typeof s['aqi'] === 'number' && Number.isFinite(s['aqi']) ? Math.min(500, Math.max(0, Math.round(s['aqi']))) : defaults.aqi,
    ...Object.fromEntries(['budget', 'sensitive', 'transit', 'transport', 'errands', 'energy'].map(key => [key, typeof s[key] === 'boolean' ? s[key] : defaults[key as keyof Settings]])) } as Settings;
}
export function getImpact(s: Settings) {
  const transport = s.transport ? (s.transit ? 12 : 9) : 0;
  return { transport, errands: s.errands ? 2 : 0, energy: s.energy ? 2.8 : 0, total: Number((transport + (s.errands ? 2 : 0) + (s.energy ? 2.8 : 0)).toFixed(1)) };
}
export function routine(s: Settings) {
  const poor = s.aqi > 200;
  const severe = s.aqi > 400;
  const family = s.lifestyle === 'Family with children';
  const senior = s.lifestyle === 'Senior citizen';
  return [
    { time: 'MORNING', title: family ? 'A gentler start for little lungs' : senior ? 'Start slow, breathe easier' : 'Start the day on a safer note', text: poor ? 'Keep exercise indoors. Winter mornings can trap pollution; check official hourly AQI before planning any outdoor time.' : 'Consider a short walk on a quiet route only when official local AQI is lower; avoid rush-hour traffic.', icon: 'sun' },
    { time: family ? 'SCHOOL RUN / DAYTIME' : 'COMMUTE / DAYTIME', title: family ? 'Take the quieter way to school' : s.lifestyle === 'Student' ? 'Make your campus trip count' : senior ? 'Keep essential trips short' : 'A cleaner commute, a lighter footprint', text: `${severe ? 'Postpone nonessential outdoor trips. Do not walk or cycle outdoors. For essential travel, use enclosed transport.' : poor ? 'Avoid busy roads and strenuous outdoor travel. Choose ' + (s.transit ? 'bus or metro with minimal outdoor waiting' : 'an enclosed shared ride') + ' when feasible.' : 'Choose ' + (s.transit ? 'bus or metro' : 'a shared ride') + '; walking or cycling suits only cleaner air and low-traffic routes.'}${poor ? ' Wear a well-fitting N95/KN95 for unavoidable outdoor exposure.' : ' If pollution rises, consider a well-fitting N95/KN95.'}`, icon: 'bus' },
    { time: 'EVENING', title: poor ? 'Bring the movement indoors' : 'Move when the air is better', text: poor ? 'Swap the outdoor workout for indoor stretching or play. Combine essential errands into one trip and avoid vehicle idling.' : 'Check official AQI again before outdoor activity. Pick a low-traffic route and keep indoor exercise as a fallback.', icon: 'leaf' },
    { time: 'NIGHT', title: 'Make room for a calmer night', text: `Damp-dust sleeping areas and avoid incense or candles. Ventilate briefly only when outdoor AQI is lower.${s.sensitive ? ' Prioritize a smoke-free room and follow your existing clinician’s care plan.' : ''}${s.budget ? ' A damp cloth is a low-cost place to start.' : ' If affordable, consider a correctly sized HEPA purifier.'}`, icon: 'moon' },
  ];
}
export function assistantReply(prompt: string, s: Settings) {
  const context = `For ${s.lifestyle.toLowerCase()} in ${s.location || 'your area'}, your entered AQI of ${s.aqi} is ${category(s.aqi).toLowerCase()}.`;
  if (/school|child/i.test(prompt)) return `${context} ${s.aqi > 200 ? 'Keep outdoor waiting short; use an enclosed shared school ride and avoid busy-road pickup points. A well-fitting N95/KN95 can reduce particle exposure when appropriate for the wearer; fit matters. Ask the school about indoor play.' : 'Choose a quieter school route; consider walking only if official local AQI and route conditions are suitable. Avoid idling at pickup.'} Check official AQI before leaving.`;
  if (/indoor|budget|home|window|purif/i.test(prompt)) return `${context} ${s.budget ? 'Start without buying equipment: ' : 'Start with source control: '}damp-dust, wet-mop, avoid incense and smoke, and use kitchen exhaust while cooking. Keep windows closed during pollution peaks, then ventilate when outdoor AQI is lower. Closed windows can trap cooking pollutants, so exhaust matters. No specific indoor AQI change is guaranteed.${s.sensitive ? ' Keep a smoke-free room and follow existing clinical advice.' : ''}`;
  if (/work|emission|transport|commute|carbon/i.test(prompt)) return `${context} ${s.transit ? 'Choose bus or metro where practical' : 'Arrange an enclosed carpool where practical'}, bundle errands, and switch off unused appliances. ${s.aqi > 200 ? 'Avoid cycling or walking as your commute in this pollution; minimize outdoor waiting and wear a well-fitting N95/KN95 when outside.' : 'Consider walking or cycling only on a low-traffic route when official AQI is suitable.'} Replacing a 100 km/week solo-car commute with ${s.transit ? 'public transport illustrates about 12' : 'a two-person carpool illustrates about 9'} kg CO₂e avoided—not a measured AQI reduction.`;
  return `${context} ${s.aqi > 400 ? 'Stay indoors where practical and postpone nonessential trips; do not walk or cycle outdoors.' : s.aqi > 200 ? 'Keep exercise indoors, avoid high-traffic roads, and use a well-fitting N95/KN95 for unavoidable outdoor exposure.' : 'Check official hourly AQI for a cleaner outdoor window and choose quieter routes.'} ${s.sensitive ? 'For a respiratory-sensitive household, limit exposure and follow your existing clinician’s care plan. ' : ''}Try asking about a school commute, indoor air on a budget, or a low-emission workday. This is educational guidance, not medical advice.`;
}
