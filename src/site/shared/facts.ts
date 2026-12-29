/** Facts both directions share. Every line comes from the current site or PLAN.md. */
export { EMAIL, PHONE, TEL } from '../../data/contact';
export const DEMO = 'Demo data. All names fictional.';

export const steps = [
  ['Call', 'Twenty free minutes on what you need and what slows you down.'],
  ['Try', 'If there’s a clear starting point, we build a free working demo of the main part. You use it, then decide.'],
  ['Build', 'You approve a line-by-line proposal and test each phase as it’s finished.'],
  ['Keep going', 'We train your staff, fix bugs for 30 days, and offer monthly care.'],
] as const;

/** When software gets its price. Every page says it with these words. */
export const quoted = 'Quoted after planning';
export const planningNote = 'For larger or unclear projects, we start with paid planning and you keep the written scope.';

/** The made-up golfers in the check-in preview on golf.shimizu-technology.com. */
export const golfers = [
  { id: 'abara', name: 'Fenwick Abara', spot: 'Team 4 · Hole 7', signed: true },
  { id: 'halvorsen', name: 'Greer Halvorsen', spot: 'Team 9 · Hole 12', signed: true },
  { id: 'lindqvist', name: 'Avery Lindqvist', spot: 'Team 4 · Hole 7', signed: false },
  { id: 'tarrant', name: 'Milo Tarrant', spot: 'Team 15 · Hole 2', signed: false },
];
