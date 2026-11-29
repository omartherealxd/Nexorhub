import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import ProjectDetail from '@/components/ProjectDetail';
import Developers from '@/components/Developers';
import Gallery from '@/components/Gallery';
import DiscordCta from '@/components/DiscordCta';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import type { Project } from '@/content';

export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects onOpen={setActiveProject} />
        <Developers />
        <Gallery />
        <DiscordCta />
        <Faq />
      </main>
      <Footer />
      {activeProject && (
        <ProjectDetail project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </div>
  );
}
