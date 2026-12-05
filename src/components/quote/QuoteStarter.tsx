import { useState, type CSSProperties, type FormEvent } from 'react';
import { PRODUCT_TYPES, QUANTITIES } from '@/lib/quote-schema';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Hero quote starter for a navy panel: two selects, then hand off to the full form on /contact.
export default function QuoteStarter() {
  const [product, setProduct] = useState('');
  const [qty, setQty] = useState('');

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (product) params.set('product', product);
    if (qty) params.set('qty', qty);
    const query = params.toString();
    window.location.assign(`/contact${query ? `?${query}` : ''}#quote`);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 text-paper" aria-label="Start a quote">
      <div className="grid gap-2">
        <Label htmlFor="qs-product" className="text-paper">What are we printing on?</Label>
        <Select value={product} onValueChange={setProduct}>
          <SelectTrigger id="qs-product" className="border-paper focus-visible:outline-paper">
            <SelectValue placeholder="Select a product" />
          </SelectTrigger>
          <SelectContent position="popper">
            {PRODUCT_TYPES.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="qs-qty" className="text-paper">Roughly how many?</Label>
        <Select value={qty} onValueChange={setQty}>
          <SelectTrigger id="qs-qty" className="border-paper focus-visible:outline-paper">
            <SelectValue placeholder="Select a quantity" />
          </SelectTrigger>
          <SelectContent position="popper">
            {QUANTITIES.map((q) => <SelectItem key={q} value={q}>{q}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <button type="submit" style={{ "--btn-ink-2": "var(--color-mustard)" } as CSSProperties} className="btn-ink mt-1 w-full focus-visible:outline-paper sm:w-auto sm:justify-self-start">
        Start my quote
      </button>
    </form>
  );
}
