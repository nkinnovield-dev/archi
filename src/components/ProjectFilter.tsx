'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface ProjectFilterProps {
  categories: string[];
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function ProjectFilter({ categories, activeFilter, onFilterChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-8 mb-16 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onFilterChange(category)}
          className={`relative px-8 py-4 font-primary text-xs font-light tracking-widest transition-all duration-300 ${
            activeFilter === category 
              ? 'text-architect-black' 
              : 'text-architect-gray-500 hover:text-architect-accent'
          }`}
        >
          {category.toUpperCase()}
          {activeFilter === category && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-px bg-architect-accent"
              layoutId="filter-underline"
              initial={false}
              transition={{ type: "spring", stiffness: 400, damping: 40 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}