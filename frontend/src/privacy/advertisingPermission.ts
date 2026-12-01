// The local choice names this provider. Neither old analytics preferences nor
// Google Consent Mode values authorize advertising.
export type AdvertisingChoice = "unset" | "accepted" | "declined";
export const advertisingKey = "hq_adsterra_consent_v1";
const lifetime = 180 * 24 * 60 * 60 * 1000;
type Preference = { version: 1; allowed: boolean; at: number };
let preference: Preference | null = null;
let documentDenial = false;
let expiryTimer: number | undefined;

export function hasGlobalPrivacyControl() {
  return typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}
export function advertisingChoice(): AdvertisingChoice {
  if (hasGlobalPrivacyControl() || documentDenial) return "declined";
  if (!preference || preference.at > Date.now() || Date.now() - preference.at >= lifetime) return "unset";
  return preference.allowed ? "accepted" : "declined";
}
export function rememberAdvertisingChoice(allowed: boolean) {
  preference = { version: 1, at: Date.now(), allowed: allowed && !hasGlobalPrivacyControl() };
  documentDenial = false;
  try { localStorage.setItem(advertisingKey, JSON.stringify(preference)); }
  catch {
    if (!preference.allowed) {
      // A quota error can reject writes while previous grants remain readable.
      documentDenial = true;
      try { localStorage.removeItem(advertisingKey); } catch { /* Denial still applies to this page. */ }
    }
  }
}
export function readAdvertisingChoice() {
  let raw: string | null;
  try { raw = localStorage.getItem(advertisingKey); } catch { return; }
  try {
    const value = JSON.parse(raw || "null");
    preference = value?.version === 1 && typeof value.allowed === "boolean" && Number.isFinite(value.at)
      && value.at <= Date.now() && Date.now() - value.at < lifetime ? value : null;
  } catch { preference = null; }
}
export function watchAdvertisingExpiry(onExpiry: () => void) {
  window.clearTimeout(expiryTimer);
  if (!preference) return;
  const remaining = preference.at + lifetime - Date.now();
  if (remaining <= 0) return;
  expiryTimer = window.setTimeout(() => {
    onExpiry();
    watchAdvertisingExpiry(onExpiry);
  }, Math.min(remaining, 2 ** 31 - 1));
}

type GppEvent = { pingData?: {
  cmpStatus?: string; signalStatus?: string; cmpDisplayStatus?: string | null; applicableSections?: unknown;
} };
export type GppApi = (
  command: "addEventListener", callback: (event: GppEvent | null, success: boolean) => void
) => void;

export function noApplicableGppSection(event: GppEvent | null) {
  const ping = event?.pingData;
  const sections = ping?.applicableSections;
  // GPP 1.1 defines [-1] as an explicit no-applicable-section decision.
  // Applicable sections require documented downstream vendor handling.
  return ping?.cmpStatus === "loaded" && ping.signalStatus === "ready" &&
    (ping.cmpDisplayStatus == null || ping.cmpDisplayStatus === "hidden" || ping.cmpDisplayStatus === "disabled") &&
    Array.isArray(sections) && sections.length === 1 && sections[0] === -1;
}
