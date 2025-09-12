'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  FolderOpen, 
  Users, 
  Newspaper, 
  Image, 
  Settings, 
  LogOut,
  Building2
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: Home },
  { name: 'Projects', href: '/admin/projects', icon: FolderOpen },
  { name: 'Team', href: '/admin/team', icon: Users },
  { name: 'News', href: '/admin/news', icon: Newspaper },
  { name: 'Media', href: '/admin/media', icon: Image },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0">
      <div className="flex flex-col flex-grow bg-architect-black overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-6 py-6">
          <Building2 className="h-8 w-8 text-architect-accent" />
          <span className="ml-3 text-xl font-bold text-architect-white">
            Admin Portal
          </span>
        </div>
        <div className="mt-6 flex flex-col flex-grow">
          <nav className="flex-1 px-4 pb-4 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group flex items-center px-3 py-3 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'bg-architect-accent text-architect-black'
                      : 'text-architect-gray-300 hover:bg-architect-gray-800 hover:text-architect-white'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 ${
                      isActive
                        ? 'text-architect-black'
                        : 'text-architect-gray-400 group-hover:text-architect-white'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="px-4 pb-4">
            <button
              onClick={handleLogout}
              className="group flex items-center w-full px-3 py-3 text-sm font-medium text-architect-gray-300 rounded-lg hover:bg-architect-gray-800 hover:text-architect-white transition-colors"
            >
              <LogOut className="mr-3 h-5 w-5 text-architect-gray-400 group-hover:text-architect-white" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}