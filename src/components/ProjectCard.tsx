'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/types';
import { motion } from 'framer-motion';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`}>
        <div className="relative overflow-hidden bg-architect-gray-100 aspect-[4/3] mb-6 hover-scale elegant-border">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-architect-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
            <div className="text-architect-white font-primary text-xs tracking-wider">VIEW PROJECT</div>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between font-primary text-xs tracking-wider text-architect-gray-500 uppercase">
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
          
          <h3 className="heading-primary text-2xl text-architect-black group-hover:text-architect-accent transition-colors duration-300">
            {project.title}
          </h3>
          
          <div className="flex items-center space-x-6 font-primary text-xs text-architect-gray-400 uppercase tracking-widest">
            <span>{project.typology}</span>
            <span className="text-architect-accent">•</span>
            <span>{project.size}</span>
            <span className="text-architect-accent">•</span>
            <span className="capitalize">{project.status}</span>
          </div>
          
          <p className="body-elegant text-architect-gray-600 text-sm leading-elegant line-clamp-3 mt-4">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}