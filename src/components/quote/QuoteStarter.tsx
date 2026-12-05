import type { CSSProperties, FormEvent } from 'react';
import { PRODUCT_TYPES, QUANTITIES } from '@/lib/quote-options';

// Hero quote starter for a navy panel: two native selects, then hand off to the full form on /contact.
// The plain GET is the no-JS path; with JS we add the #quote hash, which a GET action would drop.
const field =
  'h-12 w-full cursor-pointer appearance-none rounded-[2px] border-2 border-charcoal bg-white pl-3 pr-11 text-charcoal has-[option[value=""]:checked]:text-muted-foreground focus-visible:outline-paper [&_option]:text-charcoal';

function Picker({ name, label, placeholder, options }: { name: string; label: string; placeholder: string; options: readonly string[] }) {
  const id = `qs-${name}`;
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="font-semibold leading-tight text-paper">{label}</label>
      <div className="relative">
        <select id={id} name={name} defaultValue="" className={field}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-charcoal">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
    </div>
  );
}

export default function QuoteStarter() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(e.currentTarget)) if (v) params.set(k, String(v));
    const query = params.toString();
    window.location.assign(`/contact${query ? `?${query}` : ''}#quote`);
  }

  return (
    <form action="/contact" method="get" onSubmit={onSubmit} className="grid gap-5 text-paper" aria-label="Start a quote">
      <Picker name="product" label="What are we printing on?" placeholder="Select a product" options={PRODUCT_TYPES} />
      <Picker name="qty" label="Roughly how many?" placeholder="Select a quantity" options={QUANTITIES} />
      <button type="submit" style={{ '--btn-ink-2': 'var(--color-mustard)' } as CSSProperties} className="btn-ink mt-1 w-full focus-visible:outline-paper sm:w-auto sm:justify-self-start">
        Start my quote
      </button>
    </form>
  );
}
