import React from 'react';
import { Navigation } from '../components/portfolio/Navigation';
import { Hero } from '../components/portfolio/Hero';
import { Summary } from '../components/portfolio/Summary';
import { Achievements } from '../components/portfolio/Achievements';
import { Skills } from '../components/portfolio/Skills';
import { Projects } from '../components/portfolio/Projects';
import { Experience } from '../components/portfolio/Experience';
import { Education } from '../components/portfolio/Education';
import { Contact } from '../components/portfolio/Contact';
import { Footer } from '../components/portfolio/Footer';
export function Portfolio() {
  return <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navigation />
      <main>
        <Hero />
        <Summary />
        <Achievements />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>;
}