// Garment line drawings: charcoal strokes carry the form, hatching carries the
// tone, the fabric colour sits flat inside the lines and the print sits on top.
import { useId, type JSX, type ReactNode } from 'react';

export type GarmentKind = 'tee' | 'hoodie' | 'polo' | 'cap' | 'tote' | 'workwear' | 'stubby';

export const FABRICS = { white: '#fbfbfa', black: '#2a2a2d', navy: '#22303f', heather: '#b9bcbf', natural: '#efe9dc', hivis: '#d9f04a', teal: '#40a19a' } as const;
export type Fabric = keyof typeof FABRICS;

const W = 400;
const H = 440;
const CHARCOAL = '#303034';
const PAPER = '#f6f6f6';
const METAL = '#d3d6d8';
const TAPE = '#c4c8cb';

// Mirror an absolute M/L/C/Q path across the centre line.
const mirror = (d: string) => d.replace(/(-?[\d.]+)[ ,]+(-?[\d.]+)/g, (_, x, y) => `${W - +x} ${y}`);
const both = (...d: string[]) => d.map((p) => `${p} ${mirror(p)}`).join(' ');

// Close a left half (centre top round to centre bottom) with its mirror image.
function sym(d: string): string {
  const t = d.match(/[MLCQ]|-?[\d.]+/g) ?? [];
  const arity: Record<string, number> = { M: 1, L: 1, Q: 2, C: 3 };
  const segs: { c: string; p: number[][]; from: number[] }[] = [];
  let i = 0;
  let c = 'M';
  let cur = [0, 0];
  while (i < t.length) {
    if (/[A-Z]/.test(t[i])) c = t[i++];
    const p = Array.from({ length: arity[c] }, () => [+t[i++], +t[i++]]);
    if (c !== 'M') segs.push({ c, p, from: cur });
    cur = p[p.length - 1];
  }
  const back = segs.reverse().map((s) => `${s.c} ${[...s.p.slice(0, -1).reverse(), s.from].map(([x, y]) => `${W - x} ${y}`).join(', ')}`);
  return `${d} ${back.join(' ')} Z`;
}

const dot = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const ribs = (x0: number, x1: number, y0: number, y1: number, step: number) => {
  let d = '';
  for (let x = x0; x <= x1; x += step) d += `M${x} ${y0}L${x} ${y1}`;
  return d;
};

// Paint order. part/metal: filled and outlined; shade/dense: hatched;
// tape: reflective band clipped to the body; cord: outlined thick stroke.
type Layer =
  | ['body' | 'print' | 'outline']
  | ['part' | 'metal' | 'shade' | 'dense' | 'tape' | 'line' | 'fine' | 'stitch', string]
  | ['cord', string, number];

interface Art { body: string; layers: Layer[] }

const ART: Record<GarmentKind, Art> = {
  tee: {
    body: sym('M200 70 C 182 70, 162 67, 152 60 C 140 66, 128 72, 114 78 C 96 98, 66 140, 40 184 C 54 196, 72 206, 90 210 C 98 196, 106 184, 112 172 C 116 250, 106 330, 104 410 C 136 414, 168 416, 200 416'),
    layers: [
      ['body'],
      ['dense', sym('M200 70 C 182 70, 162 67, 152 60 C 156 90, 176 104, 200 104')],
      ['shade', 'M288 172 C 284 250, 294 330, 296 410 L 274 414 C 276 340, 268 260, 278 192 Z M288 172 L 310 210 L 334 202 C 318 196, 300 186, 288 172 Z M112 172 L 90 210 L 76 206 C 90 196, 102 186, 112 172 Z M106 300 L 104 410 L 113 412 C 112 370, 111 330, 109 300 Z'],
      ['print'],
      ['outline'],
      ['line', both('M200 104 C 176 104, 156 90, 152 60', 'M200 114 C 172 114, 148 100, 143 65', 'M114 78 C 122 110, 122 145, 112 172') + ' M118 186 C 128 196, 136 208, 140 224 M282 190 C 272 202, 266 214, 264 230 M150 412 C 152 398, 156 388, 162 380 M248 413 C 246 400, 242 392, 236 386 M68 150 C 76 158, 82 168, 84 180'],
      ['stitch', both('M106 398 C 136 403, 168 405, 200 405', 'M46 176 C 60 188, 78 198, 95 202')],
    ],
  },
  hoodie: {
    body: sym('M200 104 C 178 104, 160 101, 150 96 C 138 102, 124 108, 112 116 C 92 160, 66 270, 48 358 L 54 364 L 56 404 C 66 408, 80 408, 90 404 L 90 364 L 96 358 C 104 300, 114 240, 120 200 C 120 270, 116 330, 114 372 L 118 376 L 118 410 C 146 413, 172 414, 200 414'),
    layers: [
      ['part', sym('M200 24 C 158 24, 128 54, 128 92 C 128 104, 134 114, 146 120 L 200 128')],
      ['shade', 'M248 34 C 272 50, 276 92, 262 118 L 242 118 C 256 94, 258 60, 238 38 Z'],
      ['body'],
      ['shade', 'M280 200 C 280 270, 284 330, 286 372 L 266 372 C 268 320, 264 260, 272 212 Z M282 376 L 282 410 L 268 412 L 268 378 Z M280 200 C 290 240, 300 300, 304 358 L 320 358 C 312 300, 300 230, 288 120 Z M120 200 C 114 240, 104 300, 96 358 L 88 358 C 98 300, 108 240, 117 196 Z' + sym('M200 156 C 172 140, 152 120, 147 100 L 142 116 C 152 140, 172 158, 200 168')],
      ['print'],
      ['outline'],
      ['line', 'M128 375 L 128 342 C 140 332, 150 316, 152 298 L 248 298 C 250 316, 260 332, 272 342 L 272 375 M118 376 C 170 381, 230 381, 282 376 M124 214 C 132 226, 136 240, 137 256 M276 216 C 268 228, 264 242, 263 258 ' + both('M54 364 C 66 368, 80 368, 90 364', 'M112 116 C 124 140, 126 172, 120 200', 'M62 262 C 72 262, 82 266, 92 274')],
      ['fine', ribs(127, 273, 383, 408, 8) + ribs(62, 84, 370, 402, 7) + ribs(316, 338, 370, 402, 7)],
      ['stitch', 'M158 304 L 242 304 ' + both('M134 374 L 134 345 C 146 335, 156 318, 158 304')],
      ['part', sym('M200 36 C 168 36, 146 60, 146 92 C 146 116, 166 138, 200 156')],
      ['shade', sym('M200 50 C 178 50, 160 68, 160 94 C 160 112, 176 128, 200 140')],
      ['dense', sym('M200 50 C 178 50, 160 68, 160 94 C 166 76, 182 64, 200 64')],
      ['line', both('M200 50 C 178 50, 160 68, 160 94 C 160 112, 176 128, 200 140')],
      ['stitch', both('M200 43 C 172 43, 153 64, 153 93 C 153 114, 170 133, 200 148')],
      ['cord', both('M166 126 C 163 158, 169 190, 164 218'), 4],
      ['part', dot(166, 124, 3.4) + dot(234, 124, 3.4) + both('M160.5 216 L 167.5 216 L 167.5 232 L 160.5 232 Z')],
    ],
  },
  polo: {
    body: sym('M200 68 C 182 68, 166 66, 156 62 C 142 68, 128 74, 114 80 C 98 98, 74 132, 54 172 C 68 184, 86 192, 102 196 C 106 186, 110 176, 114 168 C 116 250, 108 330, 106 412 C 138 416, 170 418, 200 418'),
    layers: [
      ['body'],
      ['dense', sym('M200 66 C 182 66, 166 64, 156 60 C 168 76, 184 92, 200 106')],
      ['shade', 'M286 168 C 284 250, 292 330, 294 412 L 274 414 C 276 340, 268 260, 276 186 Z M286 168 L 298 196 L 320 190 C 306 186, 294 178, 286 168 Z M114 168 L 102 196 L 88 192 C 98 186, 108 178, 114 168 Z ' + both('M146 80 L 172 144 L 202 118 L 202 108 L 170 136 L 145 76 Z')],
      ['print'],
      ['outline'],
      ['line', both('M114 80 C 122 110, 122 142, 114 168', 'M60 164 C 72 175, 88 183, 106 187') + ' M120 182 C 130 192, 138 204, 141 220 M280 186 C 270 198, 264 210, 262 226 M156 416 C 158 402, 162 392, 168 386'],
      ['stitch', both('M108 400 C 138 404, 170 406, 200 406')],
      ['part', 'M190 100 L 210 100 L 210 188 L 190 188 Z'],
      ['stitch', 'M193 106 L 193 185 L 207 185 L 207 106 M193 178 L 207 178'],
      ['part', both('M156 60 C 150 66, 146 72, 145 78 L 170 136 L 198 108 C 186 92, 170 76, 156 60 Z')],
      ['stitch', both('M150 80 L 171 129 L 192 108')],
      ['part', dot(200, 124, 4) + dot(200, 154, 4)],
    ],
  },
  cap: {
    body: sym('M200 90 C 148 92, 102 124, 82 182 C 72 212, 68 250, 72 288 C 112 298, 156 302, 200 302'),
    layers: [
      ['part', sym('M200 296 C 160 296, 122 296, 104 298 C 96 306, 94 318, 98 326 C 120 358, 158 376, 200 378')],
      ['shade', sym('M200 296 C 160 296, 122 296, 104 298 C 96 306, 94 318, 98 326 C 120 358, 158 376, 200 378')],
      ['part', sym('M200 290 C 160 290, 120 290, 102 292 C 94 298, 92 310, 96 320 C 118 352, 156 368, 200 370')],
      ['shade', sym('M200 302 C 156 302, 120 296, 96 290 L 94 306 C 120 314, 156 320, 200 320')],
      ['stitch', both('M101 318 C 122 346, 158 360, 200 362', 'M104 312 C 126 336, 160 350, 200 352')],
      ['body'],
      ['shade', 'M200 92 C 240 112, 268 190, 272 300 L 360 300 L 360 80 Z'],
      ['print'],
      ['outline'],
      ['line', both('M200 90 C 160 110, 132 190, 128 300')],
      ['stitch', both('M200 102 C 166 120, 141 190, 137 300')],
      ['part', 'M186 92 C 186 84, 214 84, 214 92 C 214 98, 186 98, 186 92 Z' + dot(108, 182, 4) + dot(292, 182, 4)],
    ],
  },
  tote: {
    body: sym('M200 176 C 160 176, 122 174, 84 170 C 82 250, 80 340, 82 418 C 120 421, 160 422, 200 422'),
    layers: [
      ['cord', 'M152 175 C 152 52, 262 58, 256 175', 15],
      ['body'],
      ['shade', 'M316 170 C 318 250, 320 340, 318 418 L 298 420 C 302 340, 300 250, 300 176 Z'],
      ['print'],
      ['outline'],
      ['line', both('M84 196 C 120 200, 160 201, 200 201') + ' M96 252 C 110 264, 116 280, 118 300 M302 330 C 292 344, 288 360, 290 380 M150 404 C 160 396, 172 392, 186 392'],
      ['stitch', both('M84 205 C 120 209, 160 210, 200 210', 'M83 408 C 120 411, 160 412, 200 412')],
      ['cord', 'M136 232 L 136 172 C 136 22, 264 22, 264 172 L 264 232', 15],
      ['stitch', both('M130 208 L 142 208 L 142 228 L 130 228 Z M130 208 L 142 228 M142 208 L 130 228')],
    ],
  },
  workwear: {
    body: sym('M200 72 C 182 72, 166 70, 156 66 C 140 72, 124 80, 108 88 C 90 140, 68 260, 52 380 C 64 386, 82 388, 96 386 C 104 300, 114 230, 120 190 C 120 270, 116 350, 114 418 C 144 421, 172 422, 200 422'),
    layers: [
      ['body'],
      ['dense', sym('M200 70 C 182 70, 166 68, 156 64 C 168 80, 184 96, 200 110')],
      ['shade', 'M280 190 C 280 270, 284 350, 286 418 L 266 420 C 268 350, 264 270, 272 204 Z M280 190 C 288 240, 298 300, 304 386 L 318 386 C 312 300, 300 220, 286 120 Z ' + both('M140 84 L 164 152 L 202 118 L 202 110 L 162 146 L 139 78 Z')],
      ['tape', 'M0 254 L 400 254 L 400 272 L 0 272 Z M0 326 L 400 326 L 400 344 L 0 344 Z'],
      ['stitch', 'M0 258 L 400 258 M0 268 L 400 268 M0 330 L 400 330 M0 340 L 400 340'],
      ['print'],
      ['outline'],
      ['line', both('M108 88 C 120 120, 124 156, 120 190', 'M55 362 C 68 368, 84 370, 98 366') + ' M124 204 C 132 216, 136 230, 137 244 M276 206 C 268 218, 264 232, 263 246 M70 214 C 78 220, 86 228, 90 238'],
      ['stitch', both('M116 408 C 146 411, 172 412, 200 412')],
      ['part', 'M222 140 L 268 140 L 268 196 C 268 200, 264 204, 260 204 L 230 204 C 226 204, 222 200, 222 196 Z'],
      ['stitch', 'M226 160 L 226 195 C 226 198, 228 200, 231 200 L 259 200 C 262 200, 264 198, 264 195 L 264 160'],
      ['part', 'M220 136 L 270 136 L 270 154 L 245 164 L 220 154 Z'],
      ['stitch', 'M224 141 L 266 141 L 266 151 L 245 159 L 224 151 Z'],
      ['part', 'M192 106 L 208 106 L 208 422 L 192 422 Z'],
      ['stitch', 'M195 112 L 195 420 M205 112 L 205 420'],
      ['part', both('M156 64 C 150 70, 142 76, 140 82 L 162 146 L 198 112 C 186 96, 170 80, 156 64 Z')],
      ['stitch', both('M145 84 L 163 138 L 192 112')],
      ['part', dot(245, 155, 3.6) + dot(200, 128, 3.6) + dot(200, 186, 3.6) + dot(200, 236, 3.6) + dot(200, 300, 3.6) + dot(200, 376, 3.6)],
    ],
  },
  stubby: {
    body: sym('M200 158 C 150 158, 110 152, 100 142 C 98 220, 98 300, 100 368 C 118 384, 158 392, 200 392'),
    layers: [
      ['part', sym('M200 122 C 145 122, 100 130, 100 142 C 100 152, 145 158, 200 158')],
      ['dense', sym('M200 128 C 152 128, 112 134, 112 142 C 112 149, 152 152, 200 152')],
      ['metal', sym('M200 92 C 160 92, 128 98, 126 106 C 120 112, 118 118, 118 124 L 118 152 L 200 152')],
      ['line', both('M126 106 C 130 113, 162 118, 200 118', 'M136 104 C 142 99, 168 97, 200 97')],
      ['metal', 'M184 104 C 184 98, 216 98, 216 104 C 216 110, 184 110, 184 104 Z' + dot(200, 104, 2)],
      ['body'],
      ['shade', 'M300 142 C 302 220, 302 300, 300 368 C 294 376, 286 381, 276 384 C 282 300, 282 220, 278 150 Z M100 142 C 98 220, 98 300, 100 368 L 112 378 C 108 300, 108 220, 110 152 Z M282 112 L 282 152 L 266 152 L 266 110 Z'],
      ['print'],
      ['outline'],
      ['line', both('M100 152 C 116 164, 156 170, 200 170')],
      ['stitch', both('M100 158 C 116 170, 156 176, 200 176', 'M100 352 C 118 368, 158 376, 200 376')],
    ],
  },
};

// Front print area per garment, in its 400×440 viewBox.
export const PRINT_BOX: Record<GarmentKind, { x: number; y: number; w: number; h: number }> = {
  tee: { x: 140, y: 128, w: 120, h: 120 },
  hoodie: { x: 142, y: 178, w: 116, h: 108 },
  polo: { x: 222, y: 138, w: 54, h: 54 },
  cap: { x: 134, y: 150, w: 132, h: 118 },
  tote: { x: 108, y: 236, w: 184, h: 164 },
  workwear: { x: 126, y: 158, w: 58, h: 58 },
  stubby: { x: 118, y: 182, w: 164, h: 168 },
};

const DEFAULT_FABRIC: Partial<Record<GarmentKind, Fabric>> = { workwear: 'hivis', tote: 'natural' };

export function Garment(props: { kind: GarmentKind; fabric?: Fabric; title?: string; className?: string; children?: ReactNode }): JSX.Element {
  const { kind, title, className, children } = props;
  const fabric = FABRICS[props.fabric ?? DEFAULT_FABRIC[kind] ?? 'white'];
  const dark = props.fabric === 'black' || props.fabric === 'navy';
  const line = dark ? PAPER : CHARCOAL;
  const id = `g${useId().replace(/[^\w-]/g, '')}`;
  const { body, layers } = ART[kind];
  const box = PRINT_BOX[kind];
  const filled = layers.flatMap((l) => (l[0] === 'part' || l[0] === 'metal' ? [l[1]] : []));
  const area = `url(#${id}a)`;

  const draw = (l: Layer, i: number): ReactNode => {
    switch (l[0]) {
      case 'body': return <path key={i} d={body} stroke="none" />;
      case 'outline': return <path key={i} d={body} fill="none" />;
      case 'part': return <path key={i} d={l[1]} />;
      case 'metal': return <path key={i} d={l[1]} fill={METAL} stroke={CHARCOAL} />;
      case 'shade': return <path key={i} d={l[1]} fill={`url(#${id}h)`} stroke="none" clipPath={area} />;
      case 'dense': return <path key={i} d={l[1]} fill={`url(#${id}x)`} stroke="none" clipPath={area} />;
      case 'tape': return <path key={i} d={l[1]} fill={TAPE} stroke={CHARCOAL} strokeWidth={1.5} clipPath={`url(#${id}b)`} />;
      case 'line': return <path key={i} d={l[1]} fill="none" strokeWidth={1.5} />;
      case 'fine': return <path key={i} d={l[1]} fill="none" strokeWidth={1} />;
      case 'stitch': return <path key={i} d={l[1]} fill="none" strokeWidth={1.1} strokeDasharray="3.5 3" clipPath={area} />;
      case 'cord': return (
        <g key={i} fill="none" strokeLinecap="butt">
          <path d={l[1]} strokeWidth={l[2] + 4} />
          <path d={l[1]} stroke={fabric} strokeWidth={l[2]} />
        </g>
      );
      case 'print': return children ? (
        // isolate: warm inks multiply with each other, never with the fabric (an underbase)
        <g key={i} clipPath={`url(#${id}b)`} stroke="none" style={{ isolation: 'isolate' }}>
          <svg x={box.x} y={box.y} width={box.w} height={box.h} viewBox="0 0 100 100">{children}</svg>
        </g>
      ) : null;
    }
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <clipPath id={`${id}b`}><path d={body} /></clipPath>
        <clipPath id={`${id}a`}><path d={body} />{filled.map((d, i) => <path key={i} d={d} />)}</clipPath>
        <pattern id={`${id}h`} width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(-50)">
          <path d="M2.25 0V4.5" stroke={line} strokeWidth="1" strokeOpacity={dark ? 0.45 : 1} />
        </pattern>
        <pattern id={`${id}x`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <path d="M2 0V4M0 2H4" stroke={line} strokeWidth="1" strokeOpacity={dark ? 0.4 : 1} />
        </pattern>
      </defs>
      <g fill={fabric} stroke={line} strokeWidth={2.25} strokeLinejoin="round" strokeLinecap="round">
        {layers.map(draw)}
      </g>
    </svg>
  );
}

const INK = { teal: '#40a19a', coral: '#ea7a6c', orange: '#efa54e', mustard: '#dea436', navy: '#21435f' };
const WARM = new Set([INK.coral, INK.orange, INK.mustard]);
const isWarm = (c: string) => WARM.has(c.toLowerCase());
// Warm inks overprint only onto warm inks; teal, navy and anything else knock out.
const blend = (top: string, under?: string) => ({ mixBlendMode: isWarm(top) && (!under || isWarm(under)) ? 'multiply' : 'normal' }) as const;

// The logo's five waves (InkWaves.astro), in logo order.
const WAVES = [
  'M368.7 830.5C450.4 775.6 539.7 776.3 624.2 824.5C536.1 884.1 457.9 898.7 368.7 830.5Z',
  'M731.5 853.7C703.4 850.7 663.6 835.8 639.4 821.5C723.7 764.3 808.2 757.4 898.5 806.5C836.1 807.2 786.1 818.5 731.5 853.7Z',
  'M478.8 894.5C538.9 884.9 581.8 859.9 632.5 827.1C660.2 841.4 685.8 852.6 715.8 861.5C640.6 921.6 567.9 946.8 478.8 894.5Z',
  'M720.8 871.5C784.2 823.3 867.5 802.5 943.7 830.5C930.4 849.9 898.1 871.5 876.5 883.7C828.2 888 784.9 862.5 733.5 871C731.3 871.6 721.6 873 720.8 871.5Z',
  'M635 919.5C706.1 883.6 753.4 865 833.5 889C844.5 890.7 855.1 891.7 866.2 892.5C800.1 943.2 711.1 957.2 635 919.5Z',
];

const DISPLAY = { fontFamily: "'Archivo Variable', 'Figtree Variable', sans-serif", fontWeight: 850, fontVariationSettings: "'wdth' 125" };

export function InkPrint(props: { variant?: 'waves' | 'type' | 'badge'; inks?: string[]; label?: string }): JSX.Element {
  const { variant = 'waves' } = props;
  const id = `p${useId().replace(/[^\w-]/g, '')}`;

  if (variant === 'waves') {
    const inks = props.inks ?? [INK.teal, INK.coral, INK.orange, INK.mustard, INK.navy];
    const ink = (i: number) => inks[i % inks.length];
    // warm waves first so the cool ones knock out on top of them
    const order = [0, 1, 2, 3, 4].sort((a, b) => Number(isWarm(ink(b))) - Number(isWarm(ink(a))));
    return (
      <g transform="translate(0 35.4) scale(0.17361) translate(-368 -773)">
        {order.map((i) => <path key={i} d={WAVES[i]} fill={ink(i)} style={blend(ink(i))} />)}
      </g>
    );
  }

  if (variant === 'type') {
    const inks = props.inks ?? [INK.navy, INK.coral, INK.mustard];
    const words = (props.label ?? 'YOUR LOGO').toUpperCase().split(/\s+/).filter(Boolean);
    const longest = Math.max(...words.map((w) => w.length));
    const size = Math.min(92 / (longest * 0.82), 84 / words.length);
    const lh = size * 0.92;
    const first = 50 - (words.length * lh) / 2 + size * 0.8;
    return (
      <g style={DISPLAY} fontSize={size} textAnchor="middle">
        {words.map((w, i) => {
          const top = inks[i % inks.length];
          const under = inks[(i + 1) % inks.length];
          const y = first + i * lh;
          const len = (92 * w.length) / longest;
          return (
            <g key={i}>
              <text x={52} y={y + 2} fill={under} textLength={len} lengthAdjust="spacingAndGlyphs">{w}</text>
              <text x={50} y={y} fill={top} textLength={len} lengthAdjust="spacingAndGlyphs" style={blend(top, under)}>{w}</text>
            </g>
          );
        })}
      </g>
    );
  }

  const [ring, disc, peek] = props.inks ?? [INK.navy, INK.mustard, INK.coral];
  const star = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 6.2 : 14;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
  });
  return (
    <g>
      <path id={`${id}t`} d="M11.5 50A38.5 38.5 0 0 1 88.5 50" fill="none" />
      <path id={`${id}u`} d="M5.6 50A44.4 44.4 0 0 0 94.4 50" fill="none" />
      <circle cx="50" cy="50" r="48" fill={ring} />
      <circle cx="50" cy="50" r="34.5" fill={PAPER} />
      <circle cx="52" cy="52" r="31" fill={peek} style={blend(peek)} />
      <circle cx="50" cy="50" r="31" fill={disc} style={blend(disc, peek)} />
      <path d={`M${star.join('L')}Z`} fill={ring} />
      <g style={DISPLAY} fontSize="9" fill={PAPER} textAnchor="middle" letterSpacing="0.6">
        <text><textPath href={`#${id}t`} startOffset="50%">{(props.label ?? 'TEAM NAME').toUpperCase()}</textPath></text>
        <text><textPath href={`#${id}u`} startOffset="50%">EST. 2026</textPath></text>
      </g>
      <circle cx="7.5" cy="50" r="1.7" fill={PAPER} />
      <circle cx="92.5" cy="50" r="1.7" fill={PAPER} />
    </g>
  );
}
