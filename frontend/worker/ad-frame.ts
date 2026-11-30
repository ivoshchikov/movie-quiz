import { adFrameContentSecurityPolicy } from '../security-policy.json';
import { adProductionOrigin } from '../src/ads/placement';
import type { AdPlacement } from '../src/ads/placement';

const displayKey = '765d9f8b9fbe57d4b01acd9ad1312507';
const nativeKey = '118dc0c5f92c45c50e59ea6cd105a6d7';
const frameStyle = 'html,body{margin:0;padding:0}iframe{border:0;display:block}';

// Runs in the inner opaque sandbox before either provider script is parsed.
// These are layout signals only. Neither a load event nor a rendered element
// measures whether the network counted an impression.
function creativeDocument(placement: AdPlacement) {
  const display = placement === 'display';
  const colors = display ? '' : `#container-${nativeKey}{color-scheme:light;background:#fff;color:#161616}`;
  const monitor = `
    (() => {
      let pending = false;
      let previousHeight = 0;
      let emptyTimer;
      const blockedFrames = new Set();
      addEventListener('securitypolicyviolation', e => {
        if (e.effectiveDirective === 'frame-src' && e.blockedURI) {
          blockedFrames.add(e.blockedURI);
          schedule();
        }
      });
      function inspect() {
        pending = false;
        const container = ${display ? 'document.body' : "document.getElementById('container-" + nativeKey + "')"};
        if (!container) return;
        const visible = Array.from(container.querySelectorAll('iframe, img, a[href]')).some(el => {
          const box = el.getBoundingClientRect();
          if (box.width < 20 || box.height < 15 || getComputedStyle(el).visibility === 'hidden') return false;
          if (el instanceof HTMLImageElement) return el.complete && el.naturalWidth > 1;
          if (el instanceof HTMLIFrameElement) {
            if (el.getAttribute('src') && el.src !== 'about:blank') {
              const src = new URL(el.src, document.baseURI);
              return !blockedFrames.has(src.href) && !blockedFrames.has(src.origin);
            }
            try { return Boolean(el.contentDocument?.body?.childElementCount); } catch { return false; }
          }
          return Boolean(el.textContent.trim());
        });
        if (!visible) {
          if (previousHeight && !emptyTimer) {
            emptyTimer = setTimeout(() => parent.postMessage({ type: 'hq-ad-empty' }, '*'), 60000);
          }
          return;
        }
        clearTimeout(emptyTimer);
        emptyTimer = undefined;
        const height = ${display ? '250' : 'Math.ceil(Math.max(container.offsetHeight, container.scrollHeight))'};
        if (height > 0 && height !== previousHeight) {
          previousHeight = height;
          parent.postMessage({ type: 'hq-ad-size', height }, '*');
        }
      }
      function schedule() {
        if (!pending) { pending = true; requestAnimationFrame(inspect); }
      }
      addEventListener('error', e => {
        if (e.target?.id === 'provider-loader') parent.postMessage({ type: 'hq-ad-empty' }, '*');
      }, true);
      addEventListener('load', schedule, true);
      new MutationObserver(schedule).observe(document.body, { subtree:true, childList:true, attributes:true });
      new ResizeObserver(schedule).observe(document.body);
      schedule();
    })();`;
  // Parser insertion is intentional. Legacy Banner tags may use document.write.
  // Native's container already exists even if an async response is cached.
  const provider = display
    ? `<script>window.atOptions={key:'${displayKey}',format:'iframe',height:250,width:300,params:{}};</script>
       <script id="provider-loader" fetchpriority="low" data-cfasync="false" src="https://bauval.org/22/${displayKey}"></script>`
    : `<div id="container-${nativeKey}"></div>
       <script id="provider-loader" async fetchpriority="low" data-cfasync="false" src="https://bauval.org/21/${nativeKey}"></script>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Advertisement</title>
    <style>${frameStyle}${colors}</style></head><body><script>${monitor}</script>${provider}</body></html>`;
}

export function adFrameRequest(request: Request, parentHeaders: Headers, isProduction: boolean): Response {
  const url = new URL(request.url);
  const headers = new Headers(parentHeaders);
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  const placements: Record<string, AdPlacement> = {
    '/api/ads/frame/display': 'display',
    '/api/ads/frame/native': 'native',
  };
  const placement = placements[url.pathname];
  if (!placement || !isProduction || url.origin !== adProductionOrigin) return new Response(null, { status: 404, headers });
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    headers.set('Allow', 'GET, HEAD');
    return new Response(null, { status: 405, headers });
  }
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Content-Security-Policy', adFrameContentSecurityPolicy);
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('X-Content-Type-Options', 'nosniff');
  const inner = JSON.stringify(creativeDocument(placement)).replace(/</g, '\\u003c');
  // The provider markup is inert text until this specific parent authorizes
  // its iframe. No loader is run by a direct visit, crawler, preview or hotlink.
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Advertisement</title>
    <style>${frameStyle} html,body,iframe{width:100%;height:100%}</style><body><script>
    (() => {
      if (parent === window) return;
      const owner = ${JSON.stringify(adProductionOrigin)};
      let creative;
      addEventListener('message', e => {
        if (!creative && e.source === parent && e.origin === owner && e.data === 'hq-ad-activate') {
          creative = document.createElement('iframe');
          creative.title = 'Advertisement content';
          creative.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox');
          creative.referrerPolicy = 'strict-origin-when-cross-origin';
          creative.srcdoc = ${inner};
          document.body.append(creative);
        } else if (creative && e.source === creative.contentWindow && e.origin === 'null' &&
            (e.data?.type === 'hq-ad-size' || e.data?.type === 'hq-ad-empty')) {
          parent.postMessage({type:e.data.type, height:e.data.height}, owner);
        }
      });
      parent.postMessage({type:'hq-ad-ready'},owner);
    })();</script></body></html>`;
  return new Response(request.method === 'HEAD' ? null : html, { headers });
}
