import { useEffect, useState, useSyncExternalStore } from "react";
import { allowEuropeanChoiceAgain, consentHostAllowed, dismissPrivacySettings, getConsent, getServerConsent, openPrivacySettings,
  rejectOptionalServices, saveAdvertisingChoice, saveOutsideEuropeChoice, subscribeConsent } from "./consent";
import type { ConsentState } from "./consent";
import { hasGlobalPrivacyControl } from "./advertisingPermission";
import SiteIcon from "../components/SiteIcon";
import "./privacy.css";

export function PrivacySettingsButton() {
  return <button type="button" className="hq-privacy-link" onClick={() => {
    openPrivacySettings();
    // Only an explicit settings action moves focus. First-visit choices never do.
    requestAnimationFrame(() => document.getElementById("hq-privacy-choices")?.focus());
  }}>Privacy settings</button>;
}

export function GamePrivacyControls() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  return <>
    <button type="button" className="hq-game-privacy" aria-label="Privacy settings" title="Privacy settings"
      aria-describedby={consent.deferred ? "hq-game-privacy-status" : undefined} onClick={openPrivacySettings}>
      <SiteIcon name={consent.deferred ? "check" : "shield"} />
    </button>
    {consent.deferred && <p id="hq-game-privacy-status" className="sr-only" role="status">Analytics is off. Privacy choices will open after this game.</p>}
  </>;
}

function ChoicePanel({ consent }: { consent: ConsentState }) {
  useEffect(() => {
    // Policy links and an advertising-runtime reload carry an explicit settings
    // request. Do not leave those requested controls below the visible page.
    const query = new URLSearchParams(location.search);
    if (query.get("privacy") === "settings" || query.get("analytics") === "on") {
      document.getElementById("hq-privacy-choices")?.focus();
    }
  }, []);
  const [measurement, setMeasurement] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(consent.advertisingChoice === "accepted");
  const preview = !consentHostAllowed();
  const outside = consent.status === "ready" && consent.region === "other";
  const decline = rejectOptionalServices;
  const save = (all = false) => {
    saveAdvertisingChoice(all || advertising);
    if (outside) saveOutsideEuropeChoice(all || measurement, all || analytics);
    else dismissPrivacySettings();
  };
  const gpc = hasGlobalPrivacyControl();
  return <section id="hq-privacy-choices" className="hq-shell hq-privacy-panel" aria-labelledby="hq-privacy-title" tabIndex={-1}
    onKeyDown={event => { if (event.key === "Escape") { decline(); event.stopPropagation(); } }}>
      <h2 id="hq-privacy-title">Privacy choices</h2>
      {(outside || preview) ? <>
        <p>Allow optional audience measurement by Hard Quiz and Google Analytics, and ads by Adsterra and its partners? These services use cookies and browser/IP information. You can play and read with them off. <a href="/privacy">Privacy Policy</a></p>
        {gpc && <p>Global Privacy Control is on. Optional services stay off.</p>}
        <div className="hq-privacy-actions">
          <button type="button" onClick={() => save(true)} disabled={gpc}>Accept all</button>
          <button type="button" onClick={decline}>Reject all</button>
        </div>
        <details className="hq-privacy-details">
          <summary>Customize</summary>
          {outside && <>
        <label><input type="checkbox" checked={measurement} onChange={e => setMeasurement(e.target.checked)} disabled={gpc} /><span><strong>Site audience counters</strong><small>Random browser and page-view identifiers count visits and content use. No page URLs, emails or answers are stored in these counters.</small></span></label>
        <label><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} disabled={gpc} /><span><strong>Google Analytics</strong><small>Google measures navigation, referrals, device information and game interactions using analytics cookies and separate event identifiers. Advertising personalization stays off.</small></span></label>
          </>}
        <label><input type="checkbox" aria-label="Adsterra advertising" checked={advertising && !gpc} onChange={e => setAdvertising(e.target.checked)} disabled={gpc} /><span><strong>Adsterra advertising</strong><small>{preview
          ? "Allow a sample advertisement in this preview. Samples do not contact the ad network."
          : "Allow Adsterra and its ad partners to receive browser and IP information and use cookies to deliver and measure ads where available."}</small></span></label>
          <button type="button" onClick={() => save()}>Save choices</button>
        </details>
      </> : <>
        {consent.region === "europe" ? <>
          <p>Google manages European privacy choices. Optional measurement stays off without permission. Adsterra advertising is off in this region.</p>
        </> : <p>Optional services stay off while privacy controls are unavailable. You can keep playing and reading.</p>}
        <div className="hq-privacy-actions">
          <button type="button" onClick={decline}>Reject all</button>
          {consent.region === "europe" && <button type="button" onClick={allowEuropeanChoiceAgain}>Manage Google privacy choices</button>}
          {consent.status === "unavailable" && <button type="button" onClick={() => location.reload()}>Retry privacy controls</button>}
        </div>
        <a href="/privacy">Privacy Policy</a>
      </>}
  </section>;
}

export default function PrivacyControls() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  return consent.settings ? <ChoicePanel consent={consent} /> : null;
}
