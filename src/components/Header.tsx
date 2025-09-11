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
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-black">
            ARCHITECT
          </Link>
          
          <nav className="flex space-x-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href || 
                (item.href === '/' && pathname.startsWith('/projects'));
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-gray-600 ${
                    isActive ? 'text-black' : 'text-gray-500'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                      layoutId="underline"
                      initial={false}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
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