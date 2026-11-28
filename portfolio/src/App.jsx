import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import UniversityProjects from './components/UniversityProjects';
import Skills from './components/Skills';
import Footer from './components/Footer';

function App() {
  return (
    <div className="antialiased bg-slate-900 min-h-screen text-white">
      <Navbar />
      <Hero />
      <Projects />
      <UniversityProjects />
      <Skills />
      <Footer />
    </div>
  );
}

export default App;
