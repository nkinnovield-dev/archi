'use client';

import { useState, useEffect, useRef } from 'react';
import { projects } from '@/data/projects';
import BIGProjectCard from '@/components/BIGProjectCard';
import ProjectPortfolio from '@/components/ProjectPortfolio';
import { Project } from '@/types';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <div className="min-h-screen bg-architect-white">
        {/* Projects Stream - BIG.dk Style */}
        <div className="w-full flex justify-center py-16">
          <div className="w-full max-w-5xl px-4 md:px-8">
          {projects.map((project, index) => (
            <BIGProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              scrollY={scrollY}
              onProjectClick={openProject}
            />
          ))}
          </div>
        </div>
      </div>

      {/* Full-screen Project Portfolio */}
      {selectedProject && (
        <ProjectPortfolio 
          project={selectedProject}
          onClose={closeProject}
          allProjects={projects}
          onProjectChange={setSelectedProject}
        />
      )}
    </>
  );
}
