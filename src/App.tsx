import React, { useState } from 'react';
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
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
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