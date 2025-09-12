'use client';

import { useState, useEffect } from 'react';
import { 
  FolderOpen, 
  Users, 
  Newspaper, 
  Image,
  TrendingUp,
  Calendar,
  Eye,
  Edit
} from 'lucide-react';
import Link from 'next/link';

interface DashboardStats {
  projects: number;
  team: number;
  news: number;
  media: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    projects: 0,
    team: 0,
    news: 0,
    media: 0
  });

  useEffect(() => {
    // Load stats from data (in a real app, this would be from an API)
    setStats({
      projects: 6, // Based on current projects data
      team: 3,     // Placeholder
      news: 2,     // Placeholder
      media: 48    // Approximate from project images
    });
  }, []);

  const statItems = [
    {
      name: 'Total Projects',
      value: stats.projects,
      icon: FolderOpen,
      color: 'bg-blue-500',
      href: '/admin/projects'
    },
    {
      name: 'Team Members',
      value: stats.team,
      icon: Users,
      color: 'bg-green-500',
      href: '/admin/team'
    },
    {
      name: 'News Articles',
      value: stats.news,
      icon: Newspaper,
      color: 'bg-purple-500',
      href: '/admin/news'
    },
    {
      name: 'Media Files',
      value: stats.media,
      icon: Image,
      color: 'bg-orange-500',
      href: '/admin/media'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      action: 'Project created',
      item: 'Urban Living Complex',
      time: '2 hours ago',
      icon: FolderOpen
    },
    {
      id: 2,
      action: 'Team member updated',
      item: 'Sarah Johnson',
      time: '4 hours ago',
      icon: Users
    },
    {
      id: 3,
      action: 'News article published',
      item: 'Sustainable Design Trends',
      time: '1 day ago',
      icon: Newspaper
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-architect-gray-900">Dashboard</h1>
        <p className="text-architect-gray-600">
          Overview of your portfolio management system
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center">
              <div className={`${item.color} rounded-lg p-3`}>
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-architect-gray-600">
                  {item.name}
                </p>
                <p className="text-2xl font-bold text-architect-gray-900">
                  {item.value}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-architect-gray-900">
              Recent Activity
            </h2>
            <TrendingUp className="h-5 w-5 text-architect-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <activity.icon className="h-5 w-5 text-architect-gray-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-architect-gray-900">
                    <span className="font-medium">{activity.action}:</span>{' '}
                    {activity.item}
                  </p>
                  <p className="text-xs text-architect-gray-500">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-architect-gray-900">
              Quick Actions
            </h2>
            <Calendar className="h-5 w-5 text-architect-gray-400" />
          </div>
          <div className="space-y-3">
            <Link
              href="/admin/projects/new"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-architect-gray-50 transition-colors"
            >
              <Edit className="h-5 w-5 text-architect-accent" />
              <span className="text-sm font-medium text-architect-gray-900">
                Create New Project
              </span>
            </Link>
            <Link
              href="/admin/team/new"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-architect-gray-50 transition-colors"
            >
              <Users className="h-5 w-5 text-architect-accent" />
              <span className="text-sm font-medium text-architect-gray-900">
                Add Team Member
              </span>
            </Link>
            <Link
              href="/admin/news/new"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-architect-gray-50 transition-colors"
            >
              <Newspaper className="h-5 w-5 text-architect-accent" />
              <span className="text-sm font-medium text-architect-gray-900">
                Write News Article
              </span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-architect-gray-50 transition-colors"
            >
              <Eye className="h-5 w-5 text-architect-accent" />
              <span className="text-sm font-medium text-architect-gray-900">
                View Public Site
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}