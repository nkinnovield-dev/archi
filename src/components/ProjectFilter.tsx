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
    <div className="flex flex-wrap gap-2 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onFilterChange(category)}
          className={`relative px-6 py-2 text-sm font-medium transition-colors ${
            activeFilter === category 
              ? 'text-black' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {category}
          {activeFilter === category && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
              layoutId="filter-underline"
              initial={false}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}