import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import UniversityProjects from './components/UniversityProjects';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <UniversityProjects />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}

export default App;
