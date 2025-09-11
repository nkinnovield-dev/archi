'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Project } from '@/types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectPortfolioProps {
  project: Project;
  onClose: () => void;
  allProjects: Project[];
  onProjectChange: (project: Project) => void;
}

export default function ProjectPortfolio({ 
  project, 
  onClose, 
  allProjects, 
  onProjectChange 
}: ProjectPortfolioProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentSection, setCurrentSection] = useState<'images' | 'details'>('images');

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePreviousImage();
      if (e.key === 'ArrowRight') handleNextImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentImageIndex, project]);

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev + 1 < project.images.length ? prev + 1 : 0
    );
  };

  const handlePreviousImage = () => {
    setCurrentImageIndex((prev) => 
      prev - 1 >= 0 ? prev - 1 : project.images.length - 1
    );
  };

  const handleNextProject = () => {
    const currentIndex = allProjects.findIndex(p => p.id === project.id);
    const nextProject = allProjects[(currentIndex + 1) % allProjects.length];
    onProjectChange(nextProject);
    setCurrentImageIndex(0);
    setCurrentSection('images');
  };

  const handlePreviousProject = () => {
    const currentIndex = allProjects.findIndex(p => p.id === project.id);
    const prevProject = allProjects[
      currentIndex - 1 < 0 ? allProjects.length - 1 : currentIndex - 1
    ];
    onProjectChange(prevProject);
    setCurrentImageIndex(0);
    setCurrentSection('images');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-architect-black"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-architect-black/80 to-transparent">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center space-x-8">
            <button
              onClick={onClose}
              className="text-architect-white hover:text-architect-accent transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-architect-white">
              <h1 className="font-primary text-lg tracking-wider uppercase">
                {project.title}
              </h1>
              <p className="font-primary text-sm text-architect-gray-300 tracking-wider">
                {project.location} — {project.year}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePreviousProject}
              className="text-architect-white hover:text-architect-accent transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <span className="font-primary text-sm text-architect-gray-300 tracking-wider">
              {allProjects.findIndex(p => p.id === project.id) + 1} / {allProjects.length}
            </span>
            <button
              onClick={handleNextProject}
              className="text-architect-white hover:text-architect-accent transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Content Swiper */}
      <div className="flex h-full">
        {/* Images Section */}
        <motion.div
          className="flex-1 relative"
          animate={{ x: currentSection === 'images' ? 0 : -100 }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="relative w-full h-full"
            >
              <Image
                src={project.images[currentImageIndex]}
                alt={`${project.title} ${currentImageIndex + 1}`}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            </motion.div>
          </AnimatePresence>

          {/* Image Navigation */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-2">
              {project.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    idx === currentImageIndex 
                      ? 'bg-architect-white' 
                      : 'bg-architect-white/40'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Swipe Areas */}
          <button
            onClick={handlePreviousImage}
            className="absolute left-0 top-0 w-1/3 h-full z-10 cursor-w-resize"
          />
          <button
            onClick={handleNextImage}
            className="absolute right-0 top-0 w-1/3 h-full z-10 cursor-e-resize"
          />
        </motion.div>

        {/* Details Section */}
        <motion.div
          className="w-96 bg-architect-white p-8 overflow-y-auto"
          animate={{ x: currentSection === 'details' ? 0 : 100 }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
        >
          <div className="space-y-8">
            <div>
              <h2 className="heading-primary text-2xl mb-4 text-architect-black">
                Project Details
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase mb-1">
                    Typology
                  </h3>
                  <p className="body-elegant text-architect-gray-900">{project.typology}</p>
                </div>
                
                <div>
                  <h3 className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase mb-1">
                    Size
                  </h3>
                  <p className="body-elegant text-architect-gray-900">{project.size}</p>
                </div>
                
                <div>
                  <h3 className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase mb-1">
                    Status
                  </h3>
                  <p className="body-elegant text-architect-gray-900 capitalize">{project.status}</p>
                </div>
                
                <div>
                  <h3 className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase mb-1">
                    Client
                  </h3>
                  <p className="body-elegant text-architect-gray-900">{project.client}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="heading-primary text-lg mb-4 text-architect-black">
                Description
              </h3>
              <p className="body-elegant text-architect-gray-700 leading-elegant">
                {project.description}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Section Toggle */}
      <div className="absolute bottom-6 right-6">
        <button
          onClick={() => setCurrentSection(prev => prev === 'images' ? 'details' : 'images')}
          className="bg-architect-white/20 backdrop-blur-sm text-architect-white px-4 py-2 rounded font-primary text-xs tracking-wider uppercase hover:bg-architect-white/30 transition-colors"
        >
          {currentSection === 'images' ? 'Details' : 'Images'}
        </button>
      </div>
    </motion.div>
  );
}