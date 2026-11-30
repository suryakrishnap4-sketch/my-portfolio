import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { AboutMe } from './components/AboutMe';
import { EducationExperience } from './components/EducationExperience';
import { Resume } from './components/Resume';
import { Connect } from './components/Connect';
import { Footer } from './components/Footer';
import { BottomDock } from './components/BottomDock';

export function App() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <AboutMe />
        <EducationExperience />
        <Resume />
        <Connect />
      </main>
      <Footer />
      <BottomDock />
    </div>
  );
}

export default App;
