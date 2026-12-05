import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import PersonalProjects from './components/PersonalProjects';
import UniversityProjects from './components/UniversityProjects';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="grain" aria-hidden="true" />
      <a
        href="#contenido"
        className="visually-hidden fixed left-4 top-4 z-[90] rounded-full bg-accent px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-ink"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Projects />
        <PersonalProjects />
        <UniversityProjects />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
