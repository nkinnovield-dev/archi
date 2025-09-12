'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { projects } from '@/data/projects';
import BIGProjectCard from '@/components/BIGProjectCard';
import ProjectPortfolio from '@/components/ProjectPortfolio';
import { Project } from '@/types';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [viewMode, setViewMode] = useState<'default' | 'project'>('default');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [startX, setStartX] = useState(0);
  const [startY, setStartY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode === 'project' && selectedProject) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setCurrentImageIndex(prev => 
            prev > 0 ? prev - 1 : selectedProject.images.length - 1
          );
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setCurrentImageIndex(prev => 
            prev < selectedProject.images.length - 1 ? prev + 1 : 0
          );
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
          const prevProject = projects[currentIndex > 0 ? currentIndex - 1 : projects.length - 1];
          setSelectedProject(prevProject);
          setCurrentImageIndex(0);
        }
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
          const nextProject = projects[(currentIndex + 1) % projects.length];
          setSelectedProject(nextProject);
          setCurrentImageIndex(0);
        }
        if (e.key === 'Escape') {
          e.preventDefault();
          setViewMode('default');
          setSelectedProject(null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, selectedProject]);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setViewMode('project');
    setCurrentImageIndex(0);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setViewMode('default');
    setCurrentImageIndex(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (viewMode === 'project') {
      setStartX(e.clientX);
      setStartY(e.clientY);
      setIsDragging(true);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || viewMode !== 'project' || !selectedProject) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    // Prevent default behavior while dragging
    e.preventDefault();
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging || viewMode !== 'project' || !selectedProject) return;
    
    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    
    // Minimum swipe distance
    const minSwipeDistance = 50;
    
    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // Horizontal swipe - navigate images
      if (Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
          // Swipe right - previous image
          setCurrentImageIndex(prev => 
            prev > 0 ? prev - 1 : selectedProject.images.length - 1
          );
        } else {
          // Swipe left - next image
          setCurrentImageIndex(prev => 
            prev < selectedProject.images.length - 1 ? prev + 1 : 0
          );
        }
      }
    } else {
      // Vertical swipe - navigate projects
      if (Math.abs(deltaY) > minSwipeDistance) {
        if (deltaY > 0) {
          // Swipe down - previous project
          const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
          const prevProject = projects[currentIndex > 0 ? currentIndex - 1 : projects.length - 1];
          setSelectedProject(prevProject);
          setCurrentImageIndex(0);
        } else {
          // Swipe up - next project
          const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
          const nextProject = projects[(currentIndex + 1) % projects.length];
          setSelectedProject(nextProject);
          setCurrentImageIndex(0);
        }
      }
    }
    
    setIsDragging(false);
    setStartX(0);
    setStartY(0);
  };

  return (
    <>
      <div className="min-h-screen bg-architect-white relative">
        {/* Default View - Projects Stream */}
        <div 
          className={`transition-all duration-500 ${
            viewMode === 'project' ? 'opacity-30 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="w-full flex justify-center py-16">
            <div className="w-full max-w-5xl px-4 md:px-8">
              {projects.map((project, index) => (
                <BIGProjectCard 
                  key={project.id} 
                  project={project} 
                  index={index}
                  scrollY={scrollY}
                  onProjectClick={openProject}
                  viewMode={viewMode}
                  isSelected={selectedProject?.id === project.id}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Project View - Middle 3/5 of screen */}
        {viewMode === 'project' && selectedProject && (
          <div className="fixed inset-0 z-50 select-none">
            {/* Top 1/5 - Click to close */}
            <div 
              className="h-[20%] bg-architect-black/20 backdrop-blur-sm cursor-pointer"
              onClick={closeProject}
            />
            
            {/* Middle 3/5 - Project content */}
            <div 
              className="h-[60%] bg-architect-black/95 backdrop-blur-sm relative"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={() => setIsDragging(false)}
            >
              {/* Close Button */}
              <button
                onClick={closeProject}
                className="absolute top-6 right-6 z-60 text-architect-white hover:text-architect-accent transition-colors text-2xl"
              >
                ×
              </button>

              {/* Navigation Instructions */}
              <div className="absolute top-6 left-6 z-60 text-architect-white text-sm font-primary tracking-wider">
                <div className="space-y-1">
                  <div>← → Swipe/Keys Images</div>
                  <div>↑ ↓ Swipe/Keys Projects</div>
                  <div>ESC Close</div>
                </div>
              </div>

              {/* Project Page Numbers */}
              <div className="absolute top-6 right-20 z-60 text-architect-white text-sm font-primary tracking-wider">
                <div className="text-right space-y-1">
                  <div className="text-architect-accent">
                    Project {projects.findIndex(p => p.id === selectedProject.id) + 1}/{projects.length}
                  </div>
                  <div>
                    Image {currentImageIndex + 1}/{selectedProject.images.length}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="flex items-center justify-center h-full">
                <div className="w-full max-w-6xl px-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Current Image */}
                    <div className="relative aspect-[3/2] overflow-hidden rounded-sm">
                      <Image
                        src={selectedProject.images[currentImageIndex]}
                        alt={`${selectedProject.title} ${currentImageIndex + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                      />
                      
                      {/* Image Navigation Dots */}
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                        <div className="flex space-x-2">
                          {selectedProject.images.map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setCurrentImageIndex(idx)}
                              className={`w-2 h-2 rounded-full transition-colors ${
                                idx === currentImageIndex ? 'bg-architect-white' : 'bg-architect-white/40'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Left/Right Click Areas */}
                      <button
                        onClick={() => setCurrentImageIndex(prev => 
                          prev > 0 ? prev - 1 : selectedProject.images.length - 1
                        )}
                        className="absolute left-0 top-0 w-1/3 h-full z-10 cursor-w-resize"
                      />
                      <button
                        onClick={() => setCurrentImageIndex(prev => 
                          prev < selectedProject.images.length - 1 ? prev + 1 : 0
                        )}
                        className="absolute right-0 top-0 w-1/3 h-full z-10 cursor-e-resize"
                      />
                    </div>

                    {/* Right - Project Details */}
                    <div className="text-architect-white space-y-8">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="font-primary text-sm tracking-wider text-architect-gray-300 uppercase">
                            {selectedProject.location}
                          </span>
                          <span className="font-primary text-sm tracking-wider text-architect-gray-300 uppercase">
                            {selectedProject.year}
                          </span>
                        </div>
                        
                        <h1 className="heading-primary text-4xl md:text-5xl text-architect-white mb-6 leading-tight">
                          {selectedProject.title}
                        </h1>
                        
                        <div className="flex items-center space-x-6 font-primary text-xs text-architect-gray-400 uppercase tracking-widest mb-8">
                          <span>{selectedProject.typology}</span>
                          <span className="text-architect-accent">•</span>
                          <span>{selectedProject.size}</span>
                          <span className="text-architect-accent">•</span>
                          <span className="capitalize">{selectedProject.status}</span>
                        </div>
                      </div>

                      <div className="max-w-2xl">
                        <p className="body-elegant text-lg text-architect-gray-200 leading-elegant">
                          {selectedProject.description}
                        </p>
                      </div>

                      {/* Project Navigation */}
                      <div className="flex items-center justify-between pt-8 border-t border-architect-gray-700">
                        <span className="font-primary text-sm text-architect-gray-400 tracking-wider">
                          {projects.findIndex(p => p.id === selectedProject.id) + 1} / {projects.length}
                        </span>
                        <div className="flex space-x-4">
                          <button
                            onClick={() => {
                              const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
                              const prevProject = projects[currentIndex > 0 ? currentIndex - 1 : projects.length - 1];
                              setSelectedProject(prevProject);
                              setCurrentImageIndex(0);
                            }}
                            className="font-primary text-sm text-architect-white hover:text-architect-accent transition-colors tracking-wider"
                          >
                            PREV PROJECT
                          </button>
                          <button
                            onClick={() => {
                              const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
                              const nextProject = projects[(currentIndex + 1) % projects.length];
                              setSelectedProject(nextProject);
                              setCurrentImageIndex(0);
                            }}
                            className="font-primary text-sm text-architect-white hover:text-architect-accent transition-colors tracking-wider"
                          >
                            NEXT PROJECT
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bottom 1/5 - Click to close */}
            <div 
              className="h-[20%] bg-architect-black/20 backdrop-blur-sm cursor-pointer"
              onClick={closeProject}
            />
          </div>
        )}
      </div>
    </>
  );
}
