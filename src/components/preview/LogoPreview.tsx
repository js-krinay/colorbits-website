// "See your logo printed": pick a garment, fabric, artwork, inks and method, see it on a proof
// stage, then hand off to the quote form. Uploaded logos never leave the browser.
import { useEffect, useId, useRef, useState, type ChangeEvent, type CSSProperties, type JSX, type ReactNode } from 'react';
import { FABRICS, Garment, InkPrint, PRINT_BOX, type Fabric, type GarmentKind } from '@/components/garments/Garment';
import { INKS as HEX, NEUTRALS, isWarm } from '@/lib/inks';
import { COLOUR_COUNTS, DECORATION_METHODS, PRODUCT_TYPES } from '@/lib/quote-options';

const GARMENTS: { kind: GarmentKind; name: string; noun: string; product: (typeof PRODUCT_TYPES)[number] }[] = [
  { kind: 'tee', name: 'Tee', noun: 'tee', product: 'T-shirts' },
  { kind: 'hoodie', name: 'Hoodie', noun: 'hoodie', product: 'Hoodies / Crewnecks' },
  { kind: 'polo', name: 'Polo', noun: 'polo', product: 'Polos / Corporate wear' },
  { kind: 'cap', name: 'Cap', noun: 'cap', product: 'Hats / Caps / Beanies' },
  { kind: 'tote', name: 'Tote', noun: 'tote bag', product: 'Tote bags' },
  { kind: 'workwear', name: 'Workwear', noun: 'workwear', product: 'Uniforms & Workwear / Hi-vis' },
  { kind: 'stubby', name: 'Stubby', noun: 'stubby holder', product: 'Stubby holders' },
];

const FABRIC_NAMES: Record<Fabric, string> = { white: 'White', black: 'Black', navy: 'Navy', heather: 'Heather', natural: 'Natural', hivis: 'Hi-vis', teal: 'Teal' };

// Logo order. `chip` classes are literal so Tailwind sees them.
const INKS = [
  { name: 'Teal', hex: HEX.teal, chip: 'bg-teal' },
  { name: 'Coral', hex: HEX.coral, chip: 'bg-coral' },
  { name: 'Orange', hex: HEX.orange, chip: 'bg-orange' },
  { name: 'Mustard', hex: HEX.mustard, chip: 'bg-mustard' },
  { name: 'Navy', hex: HEX.navy, chip: 'bg-navy' },
];

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
const METHODS: { id: 'screen' | 'embroidery' | 'transfer'; name: string; value: (typeof DECORATION_METHODS)[number]; phrase: (n: number) => string }[] = [
  { id: 'screen', name: 'Screen print', value: 'Screen printing', phrase: (n) => `screen printed in ${plural(n, 'ink')}` },
  { id: 'embroidery', name: 'Embroidery', value: 'Embroidery', phrase: (n) => `embroidered in ${plural(n, 'thread colour')}` },
  { id: 'transfer', name: 'Transfer', value: 'Digital transfers', phrase: (n) => `transfer printed in ${plural(n, 'colour')}` },
];
type MethodId = (typeof METHODS)[number]['id'];

const VARIANTS = [
  { id: 'type', name: 'Type' },
  { id: 'badge', name: 'Badge' },
  { id: 'waves', name: 'Waves' },
] as const;
type Variant = (typeof VARIANTS)[number]['id'];

// Unit offsets round a circle for the transfer hairline's silhouette copies.
const OUTLINE = [[1, 0], [-1, 0], [0, 1], [0, -1], [0.71, 0.71], [0.71, -0.71], [-0.71, 0.71], [-0.71, -0.71]] as const;

const UPLOAD_TYPES = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
const UPLOAD_MAX = 5 * 1024 * 1024;

const chip =
  'relative flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border-2 border-charcoal bg-white px-3 py-2 text-charcoal has-[:checked]:bg-mustard has-[:checked]:font-semibold has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-paper has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-55';
const legend = 'mb-3 font-display text-lg font-[850] [font-stretch:125%]';

function Crosshair({ className }: { className: string }) {
  return (
    <svg className={`absolute opacity-60 ${className}`} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" />
      <path d="M12 0v24M0 12h24" />
    </svg>
  );
}

function Step({ title, children, hint }: { title: string; children: ReactNode; hint?: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className={legend}>{title}</legend>
      {children}
      {hint && <p className="mt-2 text-sm">{hint}</p>}
    </fieldset>
  );
}

export default function LogoPreview(): JSX.Element {
  const uid = useId().replace(/[^\w-]/g, '');
  const [kind, setKind] = useState<GarmentKind>('tee');
  const [fabric, setFabric] = useState<Fabric>('white');
  const [variant, setVariant] = useState<Variant>('type');
  const [label, setLabel] = useState('YOUR LOGO');
  const [upload, setUpload] = useState<{ url: string; name: string } | null>(null);
  const [error, setError] = useState('');
  const [inks, setInks] = useState<string[]>([HEX.coral, HEX.mustard, HEX.navy]);
  const [method, setMethod] = useState<MethodId>('screen');
  const printRef = useRef<SVGGElement>(null);
  const mounted = useRef(false);

  // Revokes on replacement (the old url's cleanup runs) and on unmount.
  useEffect(() => (upload ? () => URL.revokeObjectURL(upload.url) : undefined), [upload]);

  // Device pixels per print unit, for the transfer hairline; the print box scale changes with garment and viewport.
  const [devPx, setDevPx] = useState(0);
  useEffect(() => {
    const measure = () => setDevPx((printRef.current?.getScreenCTM()?.a ?? 0) * window.devicePixelRatio);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [kind]);

  // Squeegee wipe, the headline's pull in miniature: the new print lands 2px out of register,
  // wipes in left to right, then settles into register.
  const inkKey = inks.join();
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = printRef.current;
    if (!el) return;
    const off = 2 / (el.getScreenCTM()?.a || 1); // 2 screen px in print units, whatever the garment's scale
    // WAAPI can't resolve var(), so read the token's computed value.
    const ease = getComputedStyle(el).getPropertyValue('--ease-squeegee').trim() || 'ease-out';
    el.animate(
      [
        { clipPath: 'inset(0 100% 0 0)', transform: `translate(${off}px, ${off}px)`, easing: ease },
        { clipPath: 'inset(0 0 0 0)', transform: `translate(${off}px, ${off}px)`, offset: 0.6, easing: ease },
        { clipPath: 'inset(0 0 0 0)', transform: 'translate(0, 0)' },
      ],
      { duration: 450 },
    );
  }, [kind, fabric, variant, upload, inkKey, method]);

  const garment = GARMENTS.find((g) => g.kind === kind)!;
  const meth = METHODS.find((m) => m.id === method)!;
  const status = `${FABRIC_NAMES[fabric]} ${garment.noun}, ${meth.phrase(inks.length)}`;

  const inkNames = INKS.filter((i) => inks.includes(i.hex)).map((i) => i.name);
  const artwork = upload
    ? `my own file "${upload.name}" (I'll email it to you)`
    : variant === 'waves'
      ? 'the demo waves design'
      : `"${label.trim() || 'YOUR LOGO'}" in the ${variant} style`;
  // Everything chosen in the preview, carried to the quote form's Message box.
  const notes = [
    `From the logo preview: ${FABRIC_NAMES[fabric]} ${garment.noun}, ${meth.phrase(inks.length)}.`,
    `${upload ? 'Ink colours picked' : 'Inks'}: ${inkNames.join(', ')}.`,
    `Artwork: ${artwork}.`,
  ].join('\n');
  const quote = new URLSearchParams({
    product: garment.product,
    method: meth.value,
    colours: upload ? 'Not sure' : COLOUR_COUNTS[Math.min(inks.length, 4) - 1],
    placement: kind === 'polo' || kind === 'workwear' ? 'Left chest' : 'Front centre',
    notes,
  });

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!UPLOAD_TYPES.includes(file.type)) return setError("We can't preview that file. Choose a PNG, JPG, SVG or WebP image.");
    if (file.size > UPLOAD_MAX) return setError(`That file is ${(file.size / 1048576).toFixed(1)}MB, over the 5MB limit. Try a smaller export of your logo.`);
    setError('');
    setUpload({ url: URL.createObjectURL(file), name: file.name });
  }

  function toggleInk(hex: string, on: boolean) {
    setInks((cur) => INKS.map((i) => i.hex).filter((h) => (h === hex ? on : cur.includes(h))));
  }

  // Badge needs exactly three inks; cycle the picked ones to fill the slots.
  const slots = (n: number) => Array.from({ length: n }, (_, i) => inks[i % inks.length]);
  // shortcut: an uploaded <image> is never inlined, so an SVG's scripts can't run; it also can't be recoloured.
  const art = () =>
    upload ? (
      <image href={upload.url} x="2" y="2" width="96" height="96" preserveAspectRatio="xMidYMid meet" />
    ) : (
      <InkPrint variant={variant} label={label.trim() || 'YOUR LOGO'} inks={variant === 'badge' ? slots(3) : inks} />
    );

  // Effect sizes are in garment units, converted to the 100-unit print box so they read the same on a polo chest as on a tote.
  const u = 100 / PRINT_BOX[kind].w;
  // Hairline offset in print units: 0.4 garment units, but never under 1.25 device pixels.
  const hair = Math.max(0.4 * u, devPx ? 1.25 / devPx : 0);
  const print = (
    <g ref={printRef} data-testid="preview-print">
      <defs>
        {/* Satin stitches, as MethodArt draws them: a thick stroke broken into short bars, rows of it laid
            across the art at a slant, with the fabric showing between threads. */}
        <pattern id={`${uid}t`} width={2.6 * u} height={7.8 * u} patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          {/* butt: the Garment's inherited round caps would fill the breaks between bars */}
          <path d={`M0 ${3.5 * u}H${2.6 * u}`} stroke="#ffffff" strokeWidth={7 * u} strokeDasharray={`${1.6 * u} ${1 * u}`} strokeLinecap="butt" />
        </pattern>
        <mask id={`${uid}s`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <rect width="100" height="100" fill={`url(#${uid}t)`} />
        </mask>
        {/* Transfer film: the white underbase showing as a hairline round the art, from eight offset
            copies of its silhouette. A sub-pixel feMorphology radius rounds to nothing in WebKit. */}
        <mask id={`${uid}e`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="120" height="120" style={{ maskType: 'alpha' }}>
          {OUTLINE.map(([dx, dy]) => <use key={`${dx},${dy}`} href={`#${uid}a`} x={dx * hair} y={dy * hair} />)}
        </mask>
      </defs>
      {method === 'transfer' && <rect x="-10" y="-10" width="120" height="120" fill={NEUTRALS.paper} mask={`url(#${uid}e)`} />}
      {/* isolate: warm inks multiply within the art, never with the hairline's paper under it */}
      <g id={`${uid}a`} mask={method === 'embroidery' ? `url(#${uid}s)` : undefined} style={{ isolation: 'isolate' }}>{art()}</g>
    </g>
  );

  const name = (s: string) => `${uid}-${s}`;

  return (
    <div role="region" aria-label="See your logo printed" className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
      {/* Stage: the proof on the press bed */}
      <div className="relative flex h-[300px] flex-col items-center border-2 border-charcoal bg-cotton px-8 pb-9 pt-5 text-charcoal sm:h-[460px] lg:sticky lg:top-24 lg:col-span-7 lg:h-[600px] lg:pt-10">
        <Crosshair className="left-2.5 top-2.5" />
        <Crosshair className="right-2.5 top-2.5" />
        <Crosshair className="bottom-2.5 left-2.5" />
        <Crosshair className="bottom-2.5 right-2.5" />
        {upload && (
          <div className="absolute left-1/2 top-2.5 flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap">
            <span className="sep-label">Printed in {plural(inks.length, 'colour')}</span>
            <span className="flex" aria-hidden="true">
              {/* Warm chips overprint warm ones; where teal or navy meets a warm ink, the later chip butts with a trap. */}
              {INKS.filter((i) => inks.includes(i.hex)).map((i, n, all) => {
                const prev = all[n - 1];
                const trap = prev && isWarm(prev.hex) !== isWarm(i.hex);
                const overprint = prev && isWarm(prev.hex) && isWarm(i.hex);
                return (
                  <span
                    key={i.hex}
                    className={`${i.chip} relative block h-3 w-6 ${trap ? 'ink-trap ink-trap-l -ml-[1.5px]' : prev ? '-ml-1.5' : ''} ${overprint ? 'ink-multiply' : ''}`}
                    style={trap ? ({ '--trap-ink': i.hex } as CSSProperties) : undefined}
                  />
                );
              })}
            </span>
          </div>
        )}
        <Garment kind={kind} fabric={fabric} className="min-h-0 w-full max-w-[420px] flex-1">{print}</Garment>
        <p aria-live="polite" data-testid="preview-status" className="sep-label absolute inset-x-10 bottom-3 text-center leading-tight">
          {status}
        </p>
      </div>

      {/* Controls */}
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Preview options"
        className="grid gap-7 border-2 border-charcoal bg-navy p-5 text-paper sm:p-7 lg:col-span-5 [&_:focus-visible]:outline-paper"
      >
        <Step title="Garment">
          <div className="-m-2 flex snap-x snap-mandatory scroll-px-2 gap-2 overflow-x-auto p-2 sm:m-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:p-0 md:grid-cols-7 lg:grid-cols-4">
            {GARMENTS.map((g) => (
              <label key={g.kind} className={`${chip} w-[5rem] shrink-0 snap-start flex-col justify-center gap-1 px-0.5 sm:w-auto`}>
                <input type="radio" name={name('garment')} value={g.kind} checked={kind === g.kind} onChange={() => setKind(g.kind)} className="sr-only" />
                <Garment kind={g.kind} fabric={fabric} className="h-11 w-auto" />
                <span className="sep-label">{g.name}</span>
              </label>
            ))}
          </div>
        </Step>

        <Step title="Colour">
          <div className="flex flex-wrap gap-2">
            {(Object.keys(FABRICS) as Fabric[]).map((f) => (
              <label key={f} className={chip}>
                <input type="radio" name={name('fabric')} value={f} checked={fabric === f} onChange={() => setFabric(f)} className="sr-only" />
                <span aria-hidden="true" className="block size-5 border-2 border-charcoal" style={{ background: FABRICS[f] }} />
                {FABRIC_NAMES[f]}
              </label>
            ))}
          </div>
        </Step>

        <Step title="Artwork" hint="PNG, JPG, SVG or WebP, up to 5MB. Your file stays on your device; nothing is uploaded.">
          {upload ? (
            <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="min-w-0 break-all">Showing <span className="font-semibold">{upload.name}</span></span>
              <button type="button" onClick={() => setUpload(null)} className="min-h-11 font-semibold underline underline-offset-4">
                Use the demo print
              </button>
            </p>
          ) : (
            <div className="mb-4 grid gap-4">
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Demo print style">
                {VARIANTS.map((v) => (
                  <label key={v.id} className={chip}>
                    <input type="radio" name={name('variant')} value={v.id} checked={variant === v.id} onChange={() => setVariant(v.id)} className="sr-only" />
                    {v.name}
                  </label>
                ))}
              </div>
              {variant !== 'waves' && (
                <div className="grid gap-2">
                  <label htmlFor={name('label')} className="font-semibold">Label text</label>
                  <input
                    id={name('label')}
                    value={label}
                    maxLength={24}
                    onChange={(e) => setLabel(e.target.value)}
                    autoComplete="off"
                    className="h-12 w-full rounded-[2px] border-2 border-charcoal bg-white px-3 text-charcoal"
                  />
                </div>
              )}
            </div>
          )}
          <label
            className="btn-ink has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-paper"
            data-ink="paper"
          >
            {upload ? 'Replace your logo' : 'Upload your logo'}
            <input type="file" accept={UPLOAD_TYPES.join(',')} onChange={onFile} className="sr-only" />
          </label>
          {error && (
            <p role="alert" className="mt-3 border-2 border-destructive bg-error-wash p-3 font-semibold text-destructive">{error}</p>
          )}
        </Step>

        <Step
          title="Inks"
          hint={upload ? "We can't separate your artwork here, so tell us how many colours it uses." : 'Pick 1 to 4.'}
        >
          <div className="flex flex-wrap gap-2">
            {INKS.map((i) => {
              const on = inks.includes(i.hex);
              return (
                <label key={i.hex} className={chip}>
                  <input
                    type="checkbox"
                    checked={on}
                    disabled={on ? inks.length === 1 : inks.length === 4}
                    onChange={(e) => toggleInk(i.hex, e.target.checked)}
                    className="sr-only"
                  />
                  <span aria-hidden="true" className={`block size-5 border-2 border-charcoal ${i.chip}`} />
                  {i.name}
                </label>
              );
            })}
          </div>
        </Step>

        <Step title="Method">
          <div className="flex flex-wrap gap-2">
            {METHODS.map((m) => (
              <label key={m.id} className={chip}>
                <input type="radio" name={name('method')} value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} className="sr-only" />
                {m.name}
              </label>
            ))}
          </div>
        </Step>

        <div className="grid gap-3 border-t-2 border-paper pt-6 sm:flex sm:items-center sm:gap-5">
          <a
            href={`/contact?${quote}#quote`}
            className="btn-ink w-full shrink-0 whitespace-nowrap sm:w-auto"
            style={{ '--btn-ink-2': 'var(--color-mustard)' } as CSSProperties}
          >
            Quote this
          </a>
          <p className="text-sm">Opens the quote form with your garment picked.</p>
        </div>
      </form>
    </div>
  );
}
