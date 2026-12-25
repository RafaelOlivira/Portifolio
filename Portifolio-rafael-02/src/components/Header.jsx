export default function Header({ name, sections }) {
  return (
    <header className="site-header page-width">
      <a className="wordmark" href="#inicio" aria-label={`${name} — início`}>
        {name}<span aria-hidden="true">.</span>
      </a>
      <nav aria-label="Navegação principal">
        <ul className="nav-list">
          {sections.map(({ id, title }) => (
            <li key={id}><a href={`#${id}`}>{title}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}