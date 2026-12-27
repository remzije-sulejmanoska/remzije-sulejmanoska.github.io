import useTilt from './useTilt';
import Scene3D from './components/Scene3D';
import Header from './components/Header';
import Hero from './components/Hero';
import ResearchInterests from './components/ResearchInterests';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  useTilt('#projects article, #publications article, #research .grid > div');

  return (
    <div className="min-h-screen">
      <Scene3D />
      <Header />
      <main>
        <Hero />
        <ResearchInterests />
        <Publications />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
