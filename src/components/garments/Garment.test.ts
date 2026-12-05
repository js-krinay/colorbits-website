import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Garment, InkPrint, PRINT_BOX, type GarmentKind } from './Garment';

const kinds = Object.keys(PRINT_BOX) as GarmentKind[];

describe('Garment', () => {
  it.each(kinds)('places the %s print at its PRINT_BOX inside the 400x440 viewBox', (kind) => {
    const { x, y, w, h: bh } = PRINT_BOX[kind];
    expect(x >= 0 && y >= 0 && x + w <= 400 && y + bh <= 440).toBe(true);
    const html = renderToStaticMarkup(h(Garment, { kind, title: kind }, h(InkPrint)));
    expect(html).toContain(`role="img" aria-label="${kind}"`);
    expect(html).toContain(`<svg x="${x}" y="${y}" width="${w}" height="${bh}" viewBox="0 0 100 100">`);
    expect(html).not.toContain('NaN');
  });

  it('hides an untitled garment and switches to paper lines on dark fabric', () => {
    const html = renderToStaticMarkup(h(Garment, { kind: 'tee', fabric: 'black' }));
    expect(html).toContain('aria-hidden="true"');
    expect(html).toContain('stroke="#f6f6f6"');
  });

  it('multiplies warm inks only and knocks out teal and navy', () => {
    const html = renderToStaticMarkup(h('svg', null, h(InkPrint, { variant: 'waves' })));
    expect(html.match(/mix-blend-mode:multiply/g)).toHaveLength(3);
    expect(html.match(/mix-blend-mode:normal/g)).toHaveLength(2);
  });
});
