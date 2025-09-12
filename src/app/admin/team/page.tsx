'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Mail, 
  Search
} from 'lucide-react';
import { TeamMember } from '@/types';

export default function TeamManagement() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const response = await fetch('/api/admin/team');
      if (response.ok) {
        const data = await response.json();
        setTeam(data.team);
      }
    } catch (error) {
      console.error('Failed to fetch team:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this team member?')) return;

    try {
      const response = await fetch(`/api/admin/team/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setTeam(team.filter(m => m.id !== id));
      } else {
        alert('Failed to delete team member');
      }
    } catch (error) {
      alert('Failed to delete team member');
    }
  };

  const filteredTeam = team.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-architect-accent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-architect-gray-900">Team</h1>
          <p className="text-architect-gray-600">Manage your team members</p>
        </div>
        <Link
          href="/admin/team/new"
          className="bg-architect-accent text-architect-black px-4 py-2 rounded-lg font-medium hover:bg-architect-accent/90 transition-colors inline-flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Team Member</span>
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-architect-gray-400" />
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
          />
        </div>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeam.map((member) => (
          <div
            key={member.id}
            className="bg-white rounded-lg shadow-sm border border-architect-gray-200 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="relative h-64">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="text-center">
                <h3 className="font-semibold text-architect-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-architect-accent font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-architect-gray-600 mb-4 line-clamp-3">
                  {member.bio}
                </p>
                {member.email && (
                  <div className="flex items-center justify-center space-x-1 text-sm text-architect-gray-500 mb-4">
                    <Mail className="h-4 w-4" />
                    <span>{member.email}</span>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Link
                  href={`/admin/team/${member.id}`}
                  className="p-2 text-architect-gray-600 hover:text-architect-accent hover:bg-architect-gray-50 rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDelete(member.id)}
                  className="p-2 text-architect-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTeam.length === 0 && (
        <div className="text-center py-12">
          <p className="text-architect-gray-500">No team members found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}