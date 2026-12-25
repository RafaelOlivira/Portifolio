import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Technologies from './components/Technologies.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Section from './components/Section.jsx';
import { profile } from './data/portfolio.js';

const sections = [
  { id: 'sobre', number: '01', title: 'Sobre' },
  { id: 'projetos', number: '02', title: 'Projetos' },
  { id: 'tecnologias', number: '03', title: 'Tecnologias' },
  { id: 'contato', number: '04', title: 'Contato' },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header name={profile.displayName} sections={sections} />
      <main id="conteudo" className="page-width" tabIndex={-1}>
        <Hero />
        {sections.map((section) => (
          <Section key={section.id} {...section}>
            {section.id === 'sobre' && <About />}
            {section.id === 'projetos' && <Projects />}
            {section.id === 'tecnologias' && <Technologies />}
            {section.id === 'contato' && <Contact />}
          </Section>
        ))}
      </main>
      <Footer />
    </>
  );
}