import { NavLink, useLocation } from "react-router-dom";
import PrivacyControls, { PrivacySettingsButton } from "../privacy/PrivacyControls";
import { isPrivacyDocument } from "../privacy/consent";

export default function SiteFooter() {
  const { pathname } = useLocation();
  return <footer className="hq-footer">
    {!isPrivacyDocument(pathname) && <PrivacyControls />}
    <div className="hq-shell hq-footer-inner">
    <span>© {new Date().getFullYear()} Hard Quiz</span>
    <nav className="hq-footer-links" aria-label="Site information">
      <NavLink to="/how-to-play">How to play</NavLink>
      <NavLink to="/about">About</NavLink>
      <a href="/privacy">Privacy Policy</a>
      <NavLink to="/contact">Contact</NavLink>
      <PrivacySettingsButton />
    </nav>
  </div></footer>;
}
