'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TeamMember } from '@/types';
import { Save, ArrowLeft } from 'lucide-react';

interface TeamFormProps {
  member?: TeamMember;
  isEditing?: boolean;
}

export default function TeamForm({ member, isEditing = false }: TeamFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    bio: '',
    image: '',
    email: '',
  });

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        role: member.role,
        bio: member.bio,
        image: member.image,
        email: member.email || '',
      });
    }
  }, [member]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isEditing ? `/api/admin/team/${member?.id}` : '/api/admin/team';
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/admin/team');
      } else {
        alert('Failed to save team member');
      }
    } catch (error) {
      alert('Failed to save team member');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => router.back()}
          className="p-2 text-architect-gray-600 hover:text-architect-gray-900 hover:bg-architect-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-architect-gray-900">
            {isEditing ? 'Edit Team Member' : 'Add Team Member'}
          </h1>
          <p className="text-architect-gray-600">
            {isEditing ? 'Update team member information' : 'Add a new team member to your portfolio'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="Enter full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Role/Position *
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="e.g., Principal Architect, Senior Designer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Profile Image URL *
              </label>
              <input
                type="url"
                required
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Biography</h2>
          <div>
            <label className="block text-sm font-medium text-architect-gray-700 mb-2">
              Professional Bio *
            </label>
            <textarea
              required
              value={formData.bio}
              onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
              rows={4}
              className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              placeholder="Write a brief professional biography..."
            />
            <p className="text-sm text-architect-gray-500 mt-1">
              Include their expertise, experience, and key contributions to the team.
            </p>
          </div>
        </div>

        {/* Preview */}
        {formData.image && (
          <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
            <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Preview</h2>
            <div className="max-w-sm mx-auto">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <img
                    src={formData.image}
                    alt="Profile preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face';
                    }}
                  />
                </div>
                <h3 className="font-semibold text-architect-gray-900 mb-1">
                  {formData.name || 'Team Member Name'}
                </h3>
                <p className="text-sm text-architect-accent font-medium mb-3">
                  {formData.role || 'Position/Role'}
                </p>
                <p className="text-sm text-architect-gray-600">
                  {formData.bio || 'Professional biography will appear here...'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-architect-gray-300 text-architect-gray-700 rounded-lg hover:bg-architect-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="bg-architect-accent text-architect-black px-6 py-2 rounded-lg font-medium hover:bg-architect-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{loading ? 'Saving...' : isEditing ? 'Update Member' : 'Add Member'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}