'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'PROJECTS', href: '/' },
  { name: 'NEWS', href: '/news' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PEOPLE', href: '/people' },
  { name: 'CONTACT', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-architect-white/98 backdrop-blur-md border-b border-architect-gray-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="font-display text-3xl font-normal tracking-architect text-architect-black hover:text-architect-accent transition-colors duration-300">
            ASD STUDIO
          </Link>
          
          <nav className="flex space-x-12">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href === '/' && pathname.startsWith('/projects'));
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-4 py-3 text-xs font-primary font-light tracking-widest transition-all duration-300 hover:text-architect-accent ${
                    isActive ? 'text-architect-black' : 'text-architect-gray-600'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-px bg-architect-accent"
                      layoutId="underline"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}