import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getConsent, getServerConsent, subscribeConsent } from '../privacy/consent';
import { getAdMode } from './config';
import type { AdPlacement } from './config';
import './ads.css';

const sandboxPermissions = 'allow-scripts allow-popups allow-popups-to-escape-sandbox';

function LiveSlot({ placement }: { placement: AdPlacement }) {
  const mount = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    let frame: HTMLIFrameElement | undefined;
    let started = false;
    let stopped = false;
    let observer: IntersectionObserver | undefined;
    let timer: number | undefined;
    let deferred: number | undefined;

    const stop = () => {
      stopped = true;
      observer?.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(deferred);
      window.removeEventListener('message', onMessage);
      frame?.removeEventListener('error', empty);
      frame?.remove();
      unsubscribe();
    };
    const empty = () => {
      stop();
      setUnavailable(true);
    };
    const onMessage = (event: MessageEvent) => {
      if (stopped || !frame || event.source !== frame.contentWindow || event.origin !== 'null'
        || !getConsent().advertising || !event.data) return;
      if (event.data.type === 'hq-ad-ready' && !started) {
        started = true;
        // The iframe has an opaque sandbox origin. Address this specific window;
        // the receiving helper independently checks the parent and its exact origin.
        frame.contentWindow?.postMessage('hq-ad-activate', '*');
      } else if (started && event.data.type === 'hq-ad-empty') {
        empty();
      } else if (started && event.data.type === 'hq-ad-size') {
        const height = event.data.height;
        if (!Number.isInteger(height) || height < 1 || height > 4096) return;
        window.clearTimeout(timer);
        if (placement === 'native') container.style.height = height + 'px';
      }
    };
    const attach = () => {
      if (stopped || frame || !getConsent().advertising) return;
      const iframe = document.createElement('iframe');
      iframe.title = placement === 'display' ? 'Display advertisement' : 'Native advertisement';
      iframe.setAttribute('sandbox', sandboxPermissions);
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.src = '/api/ads/frame/' + placement;
      iframe.addEventListener('error', empty, { once: true });
      frame = iframe;
      window.addEventListener('message', onMessage);
      container.replaceChildren(iframe);
      // A blocked document or missing creative never leaves an indefinite hole.
      // No re-request or refresh occurs after this deadline.
      timer = window.setTimeout(empty, 60000);
    };
    const deferAttach = () => {
      observer?.disconnect();
      // A StrictMode probe can clean up before the browser issues any request.
      deferred = window.setTimeout(attach, 0);
    };
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) deferAttach();
      }, { rootMargin: '150px' });
      observer.observe(container);
    } else {
      deferAttach();
    }
    const unsubscribe = subscribeConsent(() => { if (!getConsent().advertising) stop(); });
    return stop;
  }, [placement]);

  if (unavailable) return null;
  return <section className="hq-ad-slot" data-ad-placement={placement} data-ad-mode="live" aria-label="Advertisement">
    <p className="hq-ad-label">Advertisement</p>
    <div className="hq-ad-space" data-ad-creative ref={mount} />
  </section>;
}

export function AdSlot({ placement }: { placement: AdPlacement }) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  const mode = getAdMode(placement);
  if (mode === 'off') return null;
  if (mode === 'live') return consent.advertising ? <LiveSlot key={placement} placement={placement} /> : null;
  if (consent.advertisingChoice === 'declined') return null;

  return <section className="hq-ad-slot" data-ad-placement={placement} data-ad-mode="mock" aria-label="Advertisement">
    <p className="hq-ad-label">Advertisement</p>
    <div className="hq-ad-space hq-ad-preview" data-ad-creative>
      <span>{placement === 'display' ? 'Display banner preview · 300 × 250' : 'Native banner preview'}</span>
    </div>
  </section>;
}

export default AdSlot;
