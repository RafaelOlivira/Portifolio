import { education, profile, technologies } from '../data/portfolio.js';

const graduation = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
}).format(new Date(Date.UTC(
  education.expectedGraduation.year,
  education.expectedGraduation.month - 1,
  1,
)));

export default function About() {
  const backendStack = technologies.filter((technology) =>
    ['Java', 'Spring Boot'].includes(technology),
  );
  const databases = technologies.filter((technology) =>
    ['PostgreSQL', 'MySQL'].includes(technology),
  );

  return (
    <div className="about">
      <p className="about-lead">
        Curso {education.course} na {education.institution} e tenho interesse em
        desenvolvimento Back-end.
      </p>
      <p className="about-description">
        Nos meus projetos acadêmicos, desenvolvo APIs REST com {backendStack.join(' e ')} e
        trabalho com bancos de dados relacionais, como {databases.join(' e ')}.
      </p>
      <dl className="about-details">
        <div>
          <dt>Conclusão prevista</dt>
          <dd>{graduation}</dd>
        </div>
        <div>
          <dt>Objetivo</dt>
          <dd>{profile.objective}</dd>
        </div>
      </dl>
    </div>
  );
}