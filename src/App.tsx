import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import EducationCertifications from './components/EducationCertifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const openResumeModal = () => {
    setIsResumeModalOpen(true);
  };

  const closeResumeModal = () => {
    setIsResumeModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-[#050505] font-sans overflow-x-hidden">
      <Header onOpenResume={openResumeModal} />
      <main>
        <Hero onOpenResume={openResumeModal} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <EducationCertifications />
        <ResumeSection
          isModalOpen={isResumeModalOpen}
          onCloseModal={closeResumeModal}
        />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
