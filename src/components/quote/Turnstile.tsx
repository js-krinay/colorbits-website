import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

type TurnstileApi = {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
};
declare global {
  interface Window { turnstile?: TurnstileApi }
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SRC;
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')));
    s.onerror = () => {
      scriptPromise = undefined;
      reject(new Error('turnstile failed to load'));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export type TurnstileHandle = { reset(): void };
type Props = { siteKey: string; onToken(t: string): void; onExpire(): void; onError?(): void };

const Turnstile = forwardRef<TurnstileHandle, Props>(function Turnstile({ siteKey, onToken, onExpire, onError }, ref) {
  const el = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  // Latest callbacks without re-rendering the widget when the parent re-renders.
  const cb = useRef({ onToken, onExpire, onError });
  cb.current = { onToken, onExpire, onError };

  useImperativeHandle(ref, () => ({
    reset() {
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
      cb.current.onExpire();
    },
  }), []);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !el.current) return;
        widgetId.current = ts.render(el.current, {
          sitekey: siteKey,
          callback: (t: string) => cb.current.onToken(t),
          'expired-callback': () => cb.current.onExpire(),
          'error-callback': () => { cb.current.onExpire(); cb.current.onError?.(); },
        });
      })
      .catch(() => { cb.current.onExpire(); cb.current.onError?.(); });
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = undefined;
    };
  }, [siteKey]);

  return <div ref={el} className="min-h-[65px]" />;
});

export default Turnstile;
