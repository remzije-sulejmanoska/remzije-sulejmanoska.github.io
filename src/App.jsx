import Header from './components/Header';
import Hero from './components/Hero';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <Publications />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
