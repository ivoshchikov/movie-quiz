import { useState, useSyncExternalStore } from "react";
import { Dialog } from "@headlessui/react";
import { allowEuropeanChoiceAgain, consentHostAllowed, dismissPrivacySettings, getConsent, getServerConsent, openPrivacySettings,
  saveAdvertisingChoice, saveOutsideEuropeChoice, subscribeConsent, withdrawAnalytics } from "./consent";
import type { ConsentState } from "./consent";
import { hasGlobalPrivacyControl } from "./advertisingPermission";
import SiteIcon from "../components/SiteIcon";
import "./privacy.css";

export function PrivacySettingsButton() {
  return <button type="button" className="hq-privacy-link" onClick={openPrivacySettings}>Privacy settings</button>;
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
  const [measurement, setMeasurement] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(consent.advertisingChoice === "accepted");
  const preview = !consentHostAllowed();
  const outside = consent.status === "ready" && consent.region === "other";
  const decline = () => {
    saveAdvertisingChoice(false);
    if (outside) saveOutsideEuropeChoice(false, false);
    else { withdrawAnalytics(); dismissPrivacySettings(); }
  };
  const save = () => {
    saveAdvertisingChoice(advertising);
    if (outside) saveOutsideEuropeChoice(measurement, analytics);
    else dismissPrivacySettings();
  };
  const gpc = hasGlobalPrivacyControl();
  return <Dialog open onClose={decline} className="hq-privacy-dialog">
    <div className="hq-privacy-backdrop" aria-hidden="true" />
    <div className="hq-privacy-position"><Dialog.Panel className="hq-privacy-panel">
      <Dialog.Title>Privacy settings</Dialog.Title>
      <Dialog.Description>Choose whether Hard Quiz may measure visits or show ads. You can play and read with every option off.</Dialog.Description>
      {gpc && <p role="status">Global Privacy Control is enabled. Optional analytics and advertising are off in this browser.</p>}
      {outside && <>
        <label><input type="checkbox" checked={measurement} onChange={e => setMeasurement(e.target.checked)} disabled={gpc} /><span><strong>Site audience counters</strong><small>Random browser and page-view identifiers count visits and content use. No page URLs, emails or answers are stored in these counters.</small></span></label>
        <label><input type="checkbox" checked={analytics} onChange={e => setAnalytics(e.target.checked)} disabled={gpc} /><span><strong>Google Analytics</strong><small>Google measures navigation, referrals, device information and game interactions using analytics cookies and separate event identifiers. Advertising personalization stays off.</small></span></label>
      </>}
      {(outside || preview) ? <>
        <label><input type="checkbox" aria-label="Adsterra advertising" checked={advertising && !gpc} onChange={e => setAdvertising(e.target.checked)} disabled={gpc} /><span><strong>Adsterra advertising</strong><small>{preview
          ? "Allow a sample advertisement in this preview. Samples do not contact the ad network."
          : "Allow Adsterra and its ad partners to receive browser and IP information and use cookies to deliver and measure ads where available."}</small></span></label>
        <div className="hq-privacy-actions">
          <button onClick={save}>Save choices</button>
          <button onClick={decline}>Reject all</button>
        </div>
      </> : <>
        {consent.region === "europe" ? <>
          <p>Google Privacy &amp; messaging manages the European consent choices. Our counters require device storage and content measurement. Google Analytics also requires audience analysis and an explicit analytics consent signal. Adsterra advertising is off in this region.</p>
          <button className="hq-privacy-primary" onClick={allowEuropeanChoiceAgain}>Manage Google privacy choices</button>
        </> : <p role="status">{consent.status === "loading" ? "Loading privacy controls. Optional analytics and advertising are off while we wait." : "Privacy controls could not be loaded. Optional analytics and advertising are off. You can keep playing and try again later."}</p>}
        <div className="hq-privacy-actions">
          <button onClick={decline}>Keep optional services off</button>
          {consent.status === "unavailable" && <button onClick={() => location.reload()}>Retry privacy controls</button>}
        </div>
      </>}
      <p className="hq-privacy-small">Sign-in, security and requested games use necessary processing separately. See our <a href="/privacy">Privacy Policy</a>. Google also provides a Do Not Sell or Share link where applicable.</p>
    </Dialog.Panel></div>
  </Dialog>;
}

export default function PrivacyControls() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  return consent.settings ? <ChoicePanel consent={consent} /> : null;
}
