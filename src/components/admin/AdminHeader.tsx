'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Bell, Search, User } from 'lucide-react';

export default function AdminHeader() {
  const { user } = useAuth();

  return (
    <div className="bg-white shadow-sm border-b border-architect-gray-200">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <div className="max-w-lg w-full lg:max-w-xs">
              <label htmlFor="search" className="sr-only">
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-architect-gray-400" />
                </div>
                <input
                  id="search"
                  name="search"
                  className="block w-full pl-10 pr-3 py-2 border border-architect-gray-300 rounded-lg leading-5 bg-white placeholder-architect-gray-500 focus:outline-none focus:placeholder-architect-gray-400 focus:ring-1 focus:ring-architect-accent focus:border-architect-accent text-sm"
                  placeholder="Search..."
                  type="search"
                />
              </div>
            </div>
          </div>
          <div className="ml-4 flex items-center space-x-4">
            <button className="p-2 text-architect-gray-400 hover:text-architect-gray-500 hover:bg-architect-gray-100 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-architect-accent flex items-center justify-center">
                  <User className="h-5 w-5 text-architect-black" />
                </div>
              </div>
              <div className="text-sm">
                <p className="font-medium text-architect-gray-900">
                  {user?.email}
                </p>
                <p className="text-architect-gray-500">Administrator</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}