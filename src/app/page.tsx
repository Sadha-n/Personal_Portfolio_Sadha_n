import React from 'react';
import Navbar from '@/components/Navbar';
import CinematicCanvasHero from '@/components/CinematicCanvasHero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-obsidian text-cream">
      <Navbar />
      <CinematicCanvasHero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
