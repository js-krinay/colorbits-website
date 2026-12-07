import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { INKS, NEUTRALS, isWarm } from './inks';

describe('inks', () => {
  it('matches the @theme colours in global.css', () => {
    const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');
    const theme = (name: string) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`))?.[1];
    const kebab = (k: string) => k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    for (const [name, hex] of Object.entries({ ...INKS, ...NEUTRALS })) expect(theme(kebab(name)), name).toBe(hex);
  });

  it('treats coral, orange and mustard as warm by name or hex, in any case', () => {
    expect(['coral', 'Orange', INKS.mustard, INKS.coral.toUpperCase()].every(isWarm)).toBe(true);
  });

  it('knocks out teal, navy and unknown colours', () => {
    expect(['teal', 'navy', INKS.teal, '#21435F', '#ffffff', ''].some(isWarm)).toBe(false);
  });
});
