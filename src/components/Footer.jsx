import { profile } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="site-footer page-width">
      <div className="footer-signature">
        <span>{profile.displayName}<span className="accent">.</span></span>
        <span className="footer-location">{profile.location.country}, {profile.location.state}</span>
      </div>
      <span className="footer-copyright">© {new Date().getFullYear()} {profile.displayName}</span>
      <a className="text-link" href="#inicio">Voltar ao início <span aria-hidden="true">↑</span></a>
    </footer>
  );
}