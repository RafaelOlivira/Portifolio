import { profile, socialLinks } from '../data/portfolio.js';

export default function Hero() {
  return (
    <section className="intro" id="inicio" aria-labelledby="intro-title">
      <div className="intro-meta">
        <span>Portfólio / Desenvolvimento</span>
        <span>{profile.location.country}, {profile.location.state}</span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <h1 id="intro-title">Rafael<span>Oliveira<span className="accent">.</span></span></h1>
          <h2 className="hero-title">Desenvolvedor Back-end em formação.</h2>
          <p className="hero-description">
            Estudante de Análise e Desenvolvimento de Sistemas na FATEC, com projetos
            em Java, Spring Boot e PostgreSQL.
          </p>
          <div className="hero-actions">
            <a className="hero-button hero-button-primary" href="#projetos">
              Ver projetos <span aria-hidden="true">↓</span>
            </a>
            <a className="hero-button hero-button-secondary" href={socialLinks.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a className="hero-button hero-button-secondary" href={`${import.meta.env.BASE_URL}curriculo.pdf`} target="_blank" rel="noopener noreferrer" aria-label="Ver currículo em PDF (abre em nova aba)">
              Ver currículo <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <figure className="hero-portrait">
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn de Rafael Oliveira (abre em nova aba)"
            style={{ display: 'block', borderRadius: '50%'}}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/foto-perfil-melhorada.png`}
              alt="Retrato de Rafael Oliveira"
              width={400}
              height={400}
              fetchPriority="high"
              decoding="async"
            />
          </a>
          <figcaption>
            <span>{profile.displayName}</span>
            <span className="portrait-caption-detail">Back-end / Java | Python</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
