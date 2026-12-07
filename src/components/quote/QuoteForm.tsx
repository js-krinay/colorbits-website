import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { z } from 'zod';
import {
  BRANDS,
  COLOUR_COUNTS,
  DEADLINES,
  DECORATION_METHODS,
  PLACEMENTS,
  PRODUCT_TYPES,
  QUANTITIES,
  SUPPLY_OPTIONS,
  quoteSchema,
  type QuoteInput,
} from '@/lib/quote-schema';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { site } from '@/config/site';
import Turnstile, { type TurnstileHandle } from './Turnstile';

type Props = { siteKey?: string; phone: string; phoneHref: string };
type FormIn = z.input<typeof quoteSchema>;
type Name = keyof FormIn;
type Status = 'idle' | 'success' | 'captcha' | 'error';


const FIELD_NAMES = Object.keys(quoteSchema.shape) as Name[];
const pick = <T extends readonly string[]>(options: T, v: string | null) =>
  v && (options as readonly string[]).includes(v) ? (v as T[number]) : undefined;

export default function QuoteForm({ siteKey, phone, phoneHref }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const turnstile = useRef<TurnstileHandle>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [widgetFailed, setWidgetFailed] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    setError,
    watch,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<FormIn, unknown, QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '',
      productOther: '', placements: [], message: '', turnstileToken: '',
    },
  });

  // Prefill from the hero quote starter: /contact?product=…&qty=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const product = pick(PRODUCT_TYPES, q.get('product'));
    const qty = pick(QUANTITIES, q.get('qty'));
    if (product) setValue('productType', product);
    if (qty) setValue('quantity', qty);
    // From the logo preview: accept exact option values or short method aliases.
    const methodAlias: Record<string, (typeof DECORATION_METHODS)[number]> = {
      screen: 'Screen printing', 'screen-print': 'Screen printing', embroidery: 'Embroidery', transfer: 'Digital transfers',
    };
    const rawMethod = q.get('method');
    const method = pick(DECORATION_METHODS, rawMethod) ?? (rawMethod ? methodAlias[rawMethod.toLowerCase()] : undefined);
    if (method) setValue('decoration', method);
    const rawColours = q.get('colours');
    const colours = pick(COLOUR_COUNTS, rawColours) ?? (rawColours && Number(rawColours) >= 4 ? '4+' : undefined);
    if (colours) setValue('colourCount', colours);
    const placement = pick(PLACEMENTS, q.get('placement'));
    if (placement) setValue('placements', [placement]);
    // Plain text into a textarea (React escapes it); capped well under the schema's 2000.
    const notes = q.get('notes')?.slice(0, 800);
    if (notes && !getValues('message')) setValue('message', notes);
  }, [setValue]);

  const describe = (name: Name, hint?: string) => {
    const err = errors[name];
    return {
      id: id(name),
      'aria-invalid': err ? true : undefined,
      'aria-describedby': [hint && id(`${name}-hint`), err && id(`${name}-error`)].filter(Boolean).join(' ') || undefined,
    };
  };

  async function onSubmit(data: QuoteInput) {
    setStatus('idle');
    let res: { ok?: boolean; error?: string; fieldErrors?: Record<string, string[]> } = {};
    try {
      const r = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      });
      res = await r.json().catch(() => ({}));
      if (r.ok && res.ok) return setStatus('success');
    } catch {
      // network failure: fall through to the phone fallback
    }
    // A Turnstile token is single-use, so every failed attempt needs a fresh one.
    turnstile.current?.reset();
    if (res.error === 'captcha') return setStatus('captcha');
    const fieldErrors = Object.entries(res.fieldErrors ?? {}).filter(
      ([k, v]) => FIELD_NAMES.includes(k as Name) && v?.length,
    );
    if (res.error === 'invalid' && fieldErrors.length) {
      fieldErrors.forEach(([k, v], i) => setError(k as Name, { message: v[0] }, { shouldFocus: i === 0 }));
      return;
    }
    setStatus('error');
  }

  if (status === 'success') return <Confirmation />;

  const productType = watch('productType');
  const disabled = !siteKey || isSubmitting;
  const phoneLink = <a href={phoneHref} className="font-semibold underline">{phone}</a>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Quote request" className="grid gap-10">
      {!siteKey && (
        <div className="border-2 border-charcoal bg-mustard p-4 text-charcoal sm:p-5">
          <p className="font-semibold">Online quote requests aren't switched on yet.</p>
          <p className="mt-1">
            Call us on {phoneLink}
            {site.email && <> or email <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a></>}
            {' '}and we'll get your quote started.
          </p>
        </div>
      )}

      <Group legend="You" ink="bg-teal">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="First name" htmlFor={id('firstName')} error={errors.firstName?.message} errorId={id('firstName-error')}>
            <Input autoComplete="given-name" aria-required {...describe('firstName')} {...register('firstName')} />
          </Field>
          <Field label="Last name" htmlFor={id('lastName')} error={errors.lastName?.message} errorId={id('lastName-error')}>
            <Input autoComplete="family-name" aria-required {...describe('lastName')} {...register('lastName')} />
          </Field>
          <Field label="Email" htmlFor={id('email')} error={errors.email?.message} errorId={id('email-error')}>
            <Input type="email" autoComplete="email" inputMode="email" aria-required {...describe('email')} {...register('email')} />
          </Field>
          <Field label="Phone" htmlFor={id('phone')} error={errors.phone?.message} errorId={id('phone-error')}>
            <Input type="tel" autoComplete="tel" inputMode="tel" aria-required {...describe('phone')} {...register('phone')} />
          </Field>
        </div>
      </Group>

      <Group legend="The job" ink="bg-coral">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Product" htmlFor={id('productType')} error={errors.productType?.message} errorId={id('productType-error')}>
            <Controller
              name="productType"
              control={control}
              render={({ field }) => (
                <OptionSelect field={field} options={PRODUCT_TYPES} placeholder="Select a product" aria-required {...describe('productType')} />
              )}
            />
          </Field>
          <Field label="Approximate quantity" htmlFor={id('quantity')} error={errors.quantity?.message} errorId={id('quantity-error')}>
            <Controller
              name="quantity"
              control={control}
              render={({ field }) => (
                <OptionSelect field={field} options={QUANTITIES} placeholder="Select a quantity" aria-required {...describe('quantity')} />
              )}
            />
          </Field>
          {productType === 'Other' && (
            <Field label="What product?" htmlFor={id('productOther')} error={errors.productOther?.message} errorId={id('productOther-error')} className="sm:col-span-2">
              <Input aria-required {...describe('productOther')} {...register('productOther', { shouldUnregister: true })} />
            </Field>
          )}
          <Field label="Should we supply the garments?" optional className="sm:col-span-2" as="fieldset" legendId={id('supplyGarments-legend')}>
            <Controller
              name="supplyGarments"
              control={control}
              render={({ field }) => <Chips field={field} options={SUPPLY_OPTIONS} labelledBy={id('supplyGarments-legend')} />}
            />
          </Field>
          <Field label="Preferred brand" optional htmlFor={id('brand')}>
            <Controller
              name="brand"
              control={control}
              render={({ field }) => <OptionSelect field={field} options={BRANDS} placeholder="Select a brand" id={id('brand')} />}
            />
          </Field>
        </div>
      </Group>

      <Group legend="Decoration" ink="bg-mustard">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Decoration method" optional htmlFor={id('decoration')}>
            <Controller
              name="decoration"
              control={control}
              render={({ field }) => (
                <OptionSelect field={field} options={DECORATION_METHODS} placeholder="Select a method" id={id('decoration')} />
              )}
            />
          </Field>
          <Field label="Number of print colours" optional as="fieldset" className="sm:col-span-2" legendId={id('colourCount-legend')}>
            <Controller
              name="colourCount"
              control={control}
              render={({ field }) => <Chips field={field} options={COLOUR_COUNTS} labelledBy={id('colourCount-legend')} />}
            />
          </Field>
          <Field label="Placement" optional hint="Tick every spot you'd like printed or stitched." as="fieldset" className="sm:col-span-2">
            <Controller
              name="placements"
              control={control}
              render={({ field }) => {
                const value = field.value ?? [];
                return (
                  <div className="flex flex-wrap gap-x-6 gap-y-3">
                    {PLACEMENTS.map((p, i) => (
                      <div key={p} className="flex items-center gap-2.5">
                        <Checkbox
                          id={id(`placement-${i}`)}
                          checked={value.includes(p)}
                          onCheckedChange={(c) => field.onChange(c ? [...value, p] : value.filter((v) => v !== p))}
                        />
                        <Label htmlFor={id(`placement-${i}`)} className="font-normal">{p}</Label>
                      </div>
                    ))}
                  </div>
                );
              }}
            />
          </Field>
        </div>
      </Group>

      <Group legend="Timing & notes" ink="bg-navy">
        <div className="grid gap-5">
          <Field label="Needed by" optional htmlFor={id('neededBy')} className="sm:max-w-sm">
            <Controller
              name="neededBy"
              control={control}
              render={({ field }) => (
                <OptionSelect field={field} options={DEADLINES} placeholder="Select a timeframe" id={id('neededBy')} />
              )}
            />
          </Field>
          <Field label="Message" optional htmlFor={id('message')} hint="Artwork details, garment colours, a date you're working to." hintId={id('message-hint')} error={errors.message?.message} errorId={id('message-error')}>
            <Textarea rows={5} maxLength={2000} {...describe('message', 'hint')} {...register('message')} />
          </Field>
        </div>
      </Group>

      <div className="grid gap-5 border-t-2 border-charcoal pt-8">
        <input type="hidden" {...register('turnstileToken')} />
        {siteKey && (
          <div>
            <Turnstile
              ref={turnstile}
              siteKey={siteKey}
              onToken={(t) => setValue('turnstileToken', t, { shouldValidate: isSubmitted })}
              onExpire={() => setValue('turnstileToken', '')}
              onError={() => setWidgetFailed(true)}
            />
            {widgetFailed && (
              <p role="alert" className="mt-3 border-2 border-charcoal bg-mustard p-4 font-semibold text-charcoal">
                The security check couldn't load (an ad blocker or network filter can block it). Call us on {phoneLink} instead.
              </p>
            )}
            {errors.turnstileToken && !widgetFailed && (
              <p role="alert" className="mt-2 font-semibold text-destructive">
                {errors.turnstileToken.message}. Having trouble? Call us on {phoneLink}.
              </p>
            )}
          </div>
        )}

        {status === 'captcha' && (
          <p role="alert" className="border-2 border-destructive bg-error-wash p-4 font-semibold text-destructive">
            Verification failed, please try again. Wait for the check above to pass, then send your request again, or call us on {phoneLink}.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="border-2 border-destructive bg-error-wash p-4 font-semibold text-destructive">
            Couldn't send your request. Call us on <a href={phoneHref} className="underline">{phone}</a>.
            <span className="mt-1 block font-normal text-charcoal">Your details are still here if you'd like to try again.</span>
          </p>
        )}

        <button type="submit" data-ink="navy" className="btn-ink w-full sm:w-auto sm:justify-self-start" disabled={disabled}>
          {isSubmitting ? 'Sending…' : 'Send my quote request'}
        </button>
      </div>
    </form>
  );
}

function Confirmation() {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    ref.current?.focus();
    ref.current?.scrollIntoView({ block: 'center' });
  }, []);
  return (
    <div className="border-2 border-charcoal bg-teal p-6 text-ink-deep sm:p-10">
      <h2 ref={ref} tabIndex={-1} className="type-title focus:outline-none">
        Thanks, your request is in.
      </h2>
      <p className="mt-4 max-w-[48ch] text-lg">
        The Colorbits team will look over your job and reply by email or phone. If you have artwork ready, keep it handy, we'll ask for it when we get in touch.
      </p>
    </div>
  );
}

function Group({ legend, ink, children }: { legend: string; ink: string; children: ReactNode }) {
  return (
    <fieldset className="grid gap-6">
      <legend className="mb-6 flex items-center gap-3 font-display text-2xl font-[850] [font-stretch:125%]">
        {/* the pass's ink, as a swatch on the colour bar */}
        <span aria-hidden="true" className={`block size-5 ${ink}`} />
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}

type FieldProps = {
  label: string;
  children: ReactNode;
  htmlFor?: string;
  optional?: boolean;
  hint?: string;
  hintId?: string;
  legendId?: string;
  error?: string;
  errorId?: string;
  className?: string;
  as?: 'div' | 'fieldset';
};

function Field({ label, children, htmlFor, optional, hint, hintId, legendId, error, errorId, className = '', as = 'div' }: FieldProps) {
  const text = (
    <>
      {label}
      {optional && <span className="ml-1.5 font-normal text-muted-foreground">(optional)</span>}
    </>
  );
  const Tag = as;
  return (
    <Tag className={`grid content-start gap-2 ${className}`}>
      {as === 'fieldset' ? (
        <legend id={legendId} className="mb-2 text-[1.0625rem] font-semibold leading-tight">{text}</legend>
      ) : (
        <Label htmlFor={htmlFor} className="gap-0">{text}</Label>
      )}
      {hint && <p id={hintId} className="-mt-1 text-sm text-muted-foreground">{hint}</p>}
      {children}
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </Tag>
  );
}

function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return <p id={id} className="text-sm font-semibold text-destructive">{children}</p>;
}

type CtlField = { value?: unknown; onChange(v: unknown): void; onBlur(): void; ref: (el: HTMLElement | null) => void };

function OptionSelect({
  field,
  options,
  placeholder,
  ...trigger
}: { field: CtlField; options: readonly string[]; placeholder: string; id: string; 'aria-required'?: boolean; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) {
  return (
    <Select value={(field.value as string | undefined) ?? ''} onValueChange={field.onChange}>
      <SelectTrigger ref={field.ref} onBlur={field.onBlur} {...trigger}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper">
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

function Chips({ field, options, labelledBy }: { field: CtlField; options: readonly string[]; labelledBy: string }) {
  return (
    <RadioGroup
      aria-labelledby={labelledBy}
      value={(field.value as string | undefined) ?? ''}
      onValueChange={field.onChange}
      className="flex flex-wrap gap-2"
    >
      {options.map((o) => (
        // The label wraps the radio, so a tap anywhere on the chip selects it.
        <Label
          key={o}
          className="min-h-11 cursor-pointer gap-2.5 rounded-md border-2 border-charcoal bg-white px-3 py-2 font-normal has-data-[state=checked]:bg-mustard has-data-[state=checked]:font-semibold"
        >
          <RadioGroupItem value={o} />
          {o}
        </Label>
      ))}
    </RadioGroup>
  );
}
