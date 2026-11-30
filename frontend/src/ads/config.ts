import { adProductionOrigin } from './placement';
import type { AdPlacement } from './placement';
export type { AdPlacement } from './placement';
export type AdMode = 'off' | 'mock' | 'live';

export function resolveAdMode(origin: string, setting?: string): AdMode {
  if (!setting) return origin === adProductionOrigin ? 'off' : 'mock';
  if (setting === 'live') return origin === adProductionOrigin ? 'live' : 'mock';
  return setting === 'mock' ? 'mock' : 'off';
}

export function getAdMode(placement: AdPlacement): AdMode {
  if (typeof window === 'undefined') return 'off';
  const setting = placement === 'display'
    ? import.meta.env.VITE_ADSTERRA_DISPLAY_MODE
    : import.meta.env.VITE_ADSTERRA_NATIVE_MODE;
  return resolveAdMode(window.location.origin, setting);
}
