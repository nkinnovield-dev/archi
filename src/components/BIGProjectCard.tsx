'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Project } from '@/types';
import { motion, useScroll, useTransform } from 'framer-motion';

interface BIGProjectCardProps {
  project: Project;
  index: number;
  scrollY: number;
  onProjectClick: (project: Project) => void;
  viewMode?: 'default' | 'project';
  isSelected?: boolean;
}

export default function BIGProjectCard({ project, index, scrollY, onProjectClick, viewMode = 'default', isSelected = false }: BIGProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isEnlarged, setIsEnlarged] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  // Scroll-based animations for easier scrolling
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1, 0.8, 0.6]);
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.3, 1, 1, 0.2]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current || isEnlarged) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 15;
    
    setMousePosition({ x, y });
  };

  const handleClick = () => {
    if (isEnlarged) {
      setIsEnlarged(false);
      setCurrentImageIndex(0);
    } else {
      setIsEnlarged(true);
    }
  };

  const handleNextImage = () => {
    setCurrentImageIndex(prev => 
      prev < project.images.length - 1 ? prev + 1 : 0
    );
  };

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => 
      prev > 0 ? prev - 1 : project.images.length - 1
    );
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (!isEnlarged) return;
    
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrevImage();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNextImage();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsEnlarged(false);
      setCurrentImageIndex(0);
    }
  };

  useEffect(() => {
    if (isEnlarged) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isEnlarged, currentImageIndex]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale: isEnlarged ? 1 : scale, opacity }}
      className={`mb-40 first:mt-24 last:mb-48 transition-all duration-300 ${
        isEnlarged ? 'fixed inset-0 z-50 bg-architect-black/95 flex items-center justify-center' : ''
      }`}
    >
      <div 
        className="group cursor-pointer"
        onMouseEnter={() => !isEnlarged && setIsHovered(true)}
        onMouseLeave={() => !isEnlarged && setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        {/* Project Image */}
        <div className={`flex justify-center w-full ${isEnlarged ? '' : 'mb-10'}`}>
          <div 
            ref={imageRef}
            className={`relative overflow-hidden bg-architect-gray-100 rounded-sm ${
              isEnlarged 
                ? 'w-[90vw] h-[80vh] max-w-6xl' 
                : 'w-full max-w-4xl aspect-[3/2]'
            }`}
          >
          {/* Project metadata overlay */}
          <div className="absolute top-4 left-4 z-10 bg-architect-black/60 backdrop-blur-sm px-3 py-2 rounded-sm">
            <h3 className="font-primary text-xs text-architect-white tracking-wider uppercase mb-1">
              {project.title}
            </h3>
            <p className="font-primary text-xs text-architect-gray-300 tracking-wider">
              {project.location}
            </p>
          </div>

          {/* Image navigation info when enlarged */}
          {isEnlarged && (
            <div className="absolute top-4 right-4 z-10 bg-architect-black/60 backdrop-blur-sm px-3 py-2 rounded-sm">
              <p className="font-primary text-xs text-architect-white tracking-wider">
                {currentImageIndex + 1} / {project.images.length}
              </p>
              <p className="font-primary text-xs text-architect-gray-300 tracking-wider">
                ← → Navigate • ESC Close
              </p>
            </div>
          )}
          
          <motion.div
            className="w-full h-full"
            animate={{
              scale: isEnlarged ? 1 : (isHovered ? 1.15 : 1),
              x: isEnlarged ? 0 : (isHovered ? mousePosition.x : 0),
              y: isEnlarged ? 0 : (isHovered ? mousePosition.y : 0),
            }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 250,
              mass: 0.8
            }}
          >
            <Image
              src={project.images[isEnlarged ? currentImageIndex : 0]}
              alt={`${project.title} ${isEnlarged ? currentImageIndex + 1 : 1}`}
              fill
              className="object-cover"
              sizes={isEnlarged ? "90vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1400px"}
              priority={index < 3}
            />
          </motion.div>

          {/* Navigation areas when enlarged */}
          {isEnlarged && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrevImage();
                }}
                className="absolute left-0 top-0 w-1/3 h-full z-20 cursor-w-resize hover:bg-architect-black/10 transition-colors"
                title="Previous image"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleNextImage();
                }}
                className="absolute right-0 top-0 w-1/3 h-full z-20 cursor-e-resize hover:bg-architect-black/10 transition-colors"
                title="Next image"
              />
              
              {/* Image dots indicator */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="flex space-x-2">
                  {project.images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(idx);
                      }}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        idx === currentImageIndex ? 'bg-architect-white' : 'bg-architect-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
          </div>
        </div>

        {/* Project Details - Only shown when not enlarged */}
        {!isEnlarged && (
          <div className="flex justify-center w-full">
            <div className="space-y-6 max-w-4xl text-center">
              {/* Year and Status */}
              <div className="flex items-center justify-center space-x-8">
                <span className="font-primary text-sm tracking-wider text-architect-gray-500 uppercase">
                  {project.year}
                </span>
                <span className="text-architect-accent">•</span>
                <span className="font-primary text-sm tracking-wider text-architect-gray-500 uppercase capitalize">
                  {project.status}
                </span>
              </div>

              {/* Project Meta */}
              <div className="flex items-center justify-center space-x-6 font-primary text-xs text-architect-gray-400 uppercase tracking-widest">
                <span>{project.typology}</span>
                <span className="text-architect-accent">•</span>
                <span>{project.size}</span>
              </div>

              {/* Project Description */}
              <div className="max-w-3xl mx-auto">
                <p className="body-elegant text-base md:text-lg text-architect-gray-700 leading-elegant">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}