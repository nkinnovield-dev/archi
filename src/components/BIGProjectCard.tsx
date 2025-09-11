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
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 15;
    
    setMousePosition({ x, y });
  };

  const handleClick = () => {
    onProjectClick(project);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      className={`mb-40 first:mt-24 last:mb-48 transition-all duration-300 ${
        isSelected && viewMode === 'project' ? 'ring-2 ring-architect-accent' : ''
      }`}
    >
      <div 
        className="group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onClick={handleClick}
      >
        {/* Project Image */}
        <div className="flex justify-center w-full mb-10">
          <div 
            ref={imageRef}
            className="relative w-full max-w-4xl aspect-[3/2] overflow-hidden bg-architect-gray-100 rounded-sm"
          >
          {/* Project metadata overlay on left top */}
          <div className="absolute top-4 left-4 z-10 bg-architect-black/60 backdrop-blur-sm px-3 py-2 rounded-sm">
            <h3 className="font-primary text-xs text-architect-white tracking-wider uppercase mb-1">
              {project.title}
            </h3>
            <p className="font-primary text-xs text-architect-gray-300 tracking-wider">
              {project.location}
            </p>
          </div>
          
          <motion.div
            className="w-full h-full"
            animate={{
              scale: isHovered ? 1.15 : 1,
              x: isHovered ? mousePosition.x : 0,
              y: isHovered ? mousePosition.y : 0,
            }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 250,
              mass: 0.8
            }}
          >
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1400px"
              priority={index < 3}
            />
          </motion.div>
          </div>
        </div>

        {/* Project Details */}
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
      </div>
    </motion.div>
  );
}