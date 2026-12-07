// The logo inks and neutrals as hex, for SVG fills and inline styles. Mirrors @theme in global.css
// (inks.test.ts keeps the two in step); in markup, prefer the bg-*/text-* classes.
export const INKS = { teal: '#40a19a', coral: '#ea7a6c', orange: '#efa54e', mustard: '#dea436', navy: '#21435f' } as const;
export const NEUTRALS = { charcoal: '#303034', inkDeep: '#1c1c1f', paper: '#f6f6f6', cotton: '#ececea' } as const;
export type InkName = keyof typeof INKS;

// Warm Overprint Rule: only these multiply; teal and navy knock out.
export const WARM_INKS = ['coral', 'orange', 'mustard'] as const satisfies readonly InkName[];
const warm = new Set<string>([...WARM_INKS, ...WARM_INKS.map((n) => INKS[n])]);

/** True for a warm ink, given its name or hex in any case. Anything else (teal, navy, unknown) knocks out. */
export const isWarm = (ink: string): boolean => warm.has(ink.toLowerCase());
