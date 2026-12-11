import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import EducationCertifications from './components/EducationCertifications';
import Highlights from './components/Highlights';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundAtmosphere from './components/ui/BackgroundAtmosphere';
import CursorGlow from './components/ui/CursorGlow';

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const openResumeModal = () => {
    setIsResumeModalOpen(true);
  };

  const closeResumeModal = () => {
    setIsResumeModalOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080B12] text-[#F4F7FF] font-sans overflow-x-hidden relative">
        <BackgroundAtmosphere />
        <CursorGlow />

        <Header onOpenResume={openResumeModal} />

        <main className="relative z-10">
          <Hero onOpenResume={openResumeModal} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <EducationCertifications />
          <Highlights />
          <ResumeSection
            isModalOpen={isResumeModalOpen}
            onCloseModal={closeResumeModal}
          />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
