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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/projects/${project.slug}`}>
        <div className="relative overflow-hidden bg-gray-100 aspect-[4/3] mb-4 hover-scale">
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{project.location}</span>
            <span>{project.year}</span>
          </div>
          
          <h3 className="text-xl font-semibold text-black group-hover:text-gray-700 transition-colors">
            {project.title}
          </h3>
          
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{project.typology}</span>
            <span>•</span>
            <span>{project.size}</span>
            <span>•</span>
            <span className="capitalize">{project.status}</span>
          </div>
          
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}