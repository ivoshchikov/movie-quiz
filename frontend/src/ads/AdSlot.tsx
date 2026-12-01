import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getConsent, getServerConsent, subscribeConsent } from '../privacy/consent';
import { getAdMode } from './config';
import { adProductionOrigin, adsterraPlacements } from './placement';
import type { AdPlacement } from './config';
import './ads.css';

// Removing a script element cannot unload the provider's JavaScript. Use at most
// one placement per document, and dispose of that runtime with a fresh document
// when navigating or withdrawing permission.
let documentUsed = false;
let documentLeaving = false;

function leaveAdvertisingDocument() {
  if (!documentUsed || documentLeaving) return;
  documentLeaving = true;
  const consent = getConsent();
  if (consent.settings || consent.deferred) {
    const url = new URL(window.location.href);
    url.searchParams.set('privacy', 'settings');
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  }
  // React Router stores Play again's selection and the result in history.state.
  // Reload retains it. A new document also stops pending script execution.
  window.location.reload();
}

function LiveSlot({ placement }: { placement: AdPlacement }) {
  const mount = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    let started = false;
    let stopped = false;
    let loader: HTMLScriptElement | undefined;
    let emptyTimer: number | undefined;
    let observer: MutationObserver | undefined;
    let inspectCreative: (() => void) | undefined;
    let previousOptions: unknown;
    let options: unknown;
    const globals = window as Window & { atOptions?: unknown };

    const removeSlot = () => {
      window.clearTimeout(deferred);
      window.clearTimeout(emptyTimer);
      observer?.disconnect();
      if (inspectCreative) container.removeEventListener('load', inspectCreative, true);
      if (loader) loader.onerror = null;
      container.replaceChildren();
      if (options && globals.atOptions === options) {
        if (previousOptions === undefined) delete globals.atOptions;
        else globals.atOptions = previousOptions;
      }
    };
    const empty = () => {
      if (stopped) return;
      removeSlot();
      setUnavailable(true);
    };
    const attach = () => {
      if (stopped || !container.isConnected || !getConsent().advertising) return;
      if (placement === 'display' && window.innerWidth < 300) {
        setUnavailable(true);
        return;
      }
      if (window !== window.top || window.location.origin !== adProductionOrigin || documentUsed || documentLeaving) {
        setUnavailable(true);
        return;
      }
      documentUsed = started = true;
      const config = adsterraPlacements[placement];
      if (placement === 'native') {
        const nativeContainer = document.createElement('div');
        nativeContainer.id = 'container-' + config.key;
        container.appendChild(nativeContainer);
      } else {
        previousOptions = globals.atOptions;
        options = { key: config.key, format: 'iframe', height: 250, width: 300, params: {} };
        globals.atOptions = options;
      }
      loader = document.createElement('script');
      loader.src = config.src;
      loader.async = placement === 'native';
      loader.setAttribute('data-cfasync', 'false');
      loader.onerror = empty;

      // DOM evidence only prevents collapsing a rendered creative. It does not
      // establish fill within a provider frame or a counted impression.
      const inspect = () => {
        const rendered = Array.from(container.querySelectorAll('iframe, img, a[href]')).some(element => {
          const box = element.getBoundingClientRect();
          if (box.width < 20 || box.height < 15 || getComputedStyle(element).visibility === 'hidden') return false;
          if (element instanceof HTMLImageElement) return element.complete && element.naturalWidth > 1;
          return true;
        });
        if (rendered) {
          window.clearTimeout(emptyTimer);
          observer?.disconnect();
          container.removeEventListener('load', inspect, true);
        }
      };
      inspectCreative = inspect;
      container.addEventListener('load', inspect, true);
      observer = new MutationObserver(inspect);
      observer.observe(container, { subtree: true, childList: true, attributes: true });
      emptyTimer = window.setTimeout(empty, 60000);
      // Exact supplied tag in the top-level page. No publisher iframe,
      // document.write interception, proxy, modified URL or automatic refresh.
      container.appendChild(loader);
    };

    // One task lets StrictMode finish its setup/cleanup probe before requesting
    // a script. There is no viewport, idle or artificial loading delay.
    const deferred = window.setTimeout(attach, 0);
    const unsubscribe = subscribeConsent(() => {
      if (!getConsent().advertising) {
        stopped = true;
        removeSlot();
        if (started) leaveAdvertisingDocument();
      }
    });
    return () => {
      stopped = true;
      removeSlot();
      unsubscribe();
      if (started) leaveAdvertisingDocument();
    };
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
