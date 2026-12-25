import { useState } from 'react';
import { profile, socialLinks } from '../data/portfolio.js';

export default function Contact() {
  const [copyMessage, setCopyMessage] = useState('');
  const [isCopying, setIsCopying] = useState(false);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  async function copyEmail() {
    setCopyMessage('');
    setIsCopying(true);
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard API indisponível');
      }
      await navigator.clipboard.writeText(profile.email);
      setCopyMessage('E-mail copiado');
    } catch {
      setCopyMessage('Não foi possível copiar. Selecione e copie o endereço acima manualmente.');
    } finally {
      setIsCopying(false);
    }
  }

  return (
    <div className="contact">
      <p className="contact-heading">Vamos conversar<span className="accent">.</span></p>
      <p className="contact-description">
        Busco uma oportunidade de estágio em desenvolvimento Back-end.
        Para conversar sobre uma vaga, entre em contato por e-mail ou pelo LinkedIn.
      </p>
      <div className="contact-email">
        <span className="contact-label">E-mail profissional</span>
        <span className="contact-email-address">{profile.email}</span>
        <div className="contact-actions">
          <a
            className="hero-button hero-button-primary"
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enviar e-mail pelo Gmail (abre em nova aba)"
          >
            Enviar e-mail <span aria-hidden="true">↗</span>
          </a>
          <button
            className="hero-button hero-button-secondary"
            type="button"
            onClick={copyEmail}
            disabled={isCopying}
            aria-describedby="email-copy-status"
          >
            Copiar e-mail
          </button>
        </div>
        <p className="contact-copy-status" id="email-copy-status" role="status" aria-live="polite" aria-atomic="true">
          {copyMessage}
        </p>
      </div>
      <ul className="contact-networks" aria-label="Perfis profissionais">
        <li><a className="text-link" href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
        <li><a className="text-link" href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
      </ul>
    </div>
  );
}