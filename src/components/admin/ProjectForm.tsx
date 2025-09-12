'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Project } from '@/types';
import { Save, ArrowLeft, Plus, X } from 'lucide-react';

interface ProjectFormProps {
  project?: Project;
  isEditing?: boolean;
}

export default function ProjectForm({ project, isEditing = false }: ProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    location: '',
    year: new Date().getFullYear(),
    client: '',
    typology: '',
    size: '',
    status: 'planning' as Project['status'],
    images: [''],
    description: '',
    philosophy: '',
    team: [''],
    collaborators: [''],
    featured: false,
  });

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title,
        slug: project.slug,
        location: project.location,
        year: project.year,
        client: project.client,
        typology: project.typology,
        size: project.size,
        status: project.status,
        images: project.images,
        description: project.description,
        philosophy: project.philosophy,
        team: project.team,
        collaborators: project.collaborators,
        featured: project.featured,
      });
    }
  }, [project]);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleTitleChange = (title: string) => {
    setFormData(prev => ({
      ...prev,
      title,
      slug: generateSlug(title)
    }));
  };

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  const addImage = () => {
    setFormData(prev => ({ ...prev, images: [...prev.images, ''] }));
  };

  const removeImage = (index: number) => {
    if (formData.images.length > 1) {
      const newImages = formData.images.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, images: newImages }));
    }
  };

  const handleTeamChange = (index: number, value: string) => {
    const newTeam = [...formData.team];
    newTeam[index] = value;
    setFormData(prev => ({ ...prev, team: newTeam }));
  };

  const addTeamMember = () => {
    setFormData(prev => ({ ...prev, team: [...prev.team, ''] }));
  };

  const removeTeamMember = (index: number) => {
    if (formData.team.length > 1) {
      const newTeam = formData.team.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, team: newTeam }));
    }
  };

  const handleCollaboratorChange = (index: number, value: string) => {
    const newCollaborators = [...formData.collaborators];
    newCollaborators[index] = value;
    setFormData(prev => ({ ...prev, collaborators: newCollaborators }));
  };

  const addCollaborator = () => {
    setFormData(prev => ({ ...prev, collaborators: [...prev.collaborators, ''] }));
  };

  const removeCollaborator = (index: number) => {
    if (formData.collaborators.length > 1) {
      const newCollaborators = formData.collaborators.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, collaborators: newCollaborators }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Clean up empty arrays
      const cleanData = {
        ...formData,
        images: formData.images.filter(img => img.trim()),
        team: formData.team.filter(member => member.trim()),
        collaborators: formData.collaborators.filter(collab => collab.trim()),
      };

      const url = isEditing ? `/api/admin/projects/${project?.id}` : '/api/admin/projects';
      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(cleanData),
      });

      if (response.ok) {
        router.push('/admin/projects');
      } else {
        alert('Failed to save project');
      }
    } catch (error) {
      alert('Failed to save project');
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
            {isEditing ? 'Edit Project' : 'Create Project'}
          </h1>
          <p className="text-architect-gray-600">
            {isEditing ? 'Update project details' : 'Add a new project to your portfolio'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="Enter project title"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Slug
              </label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="project-url-slug"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="City, Country"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Year *
              </label>
              <input
                type="number"
                required
                value={formData.year}
                onChange={(e) => setFormData(prev => ({ ...prev, year: parseInt(e.target.value) }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                min="1990"
                max="2030"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Client *
              </label>
              <input
                type="text"
                required
                value={formData.client}
                onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="Client name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Typology *
              </label>
              <input
                type="text"
                required
                value={formData.typology}
                onChange={(e) => setFormData(prev => ({ ...prev, typology: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="e.g., Residential, Commercial, Cultural"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Size *
              </label>
              <input
                type="text"
                required
                value={formData.size}
                onChange={(e) => setFormData(prev => ({ ...prev, size: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="e.g., 45,000 m²"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Status *
              </label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as Project['status'] }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              >
                <option value="planning">Planning</option>
                <option value="under-construction">Under Construction</option>
                <option value="completed">Completed</option>
                <option value="competition">Competition</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="rounded border-architect-gray-300 text-architect-accent focus:ring-architect-accent focus:ring-offset-0"
              />
              <span className="ml-2 text-sm font-medium text-architect-gray-700">Featured Project</span>
            </label>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-architect-gray-900">Project Images</h2>
            <button
              type="button"
              onClick={addImage}
              className="text-architect-accent hover:text-architect-accent/80 text-sm font-medium flex items-center space-x-1"
            >
              <Plus className="h-4 w-4" />
              <span>Add Image</span>
            </button>
          </div>
          <div className="space-y-4">
            {formData.images.map((image, index) => (
              <div key={index} className="flex items-center space-x-3">
                <input
                  type="url"
                  value={image}
                  onChange={(e) => handleImageChange(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                  placeholder="Image URL"
                />
                {formData.images.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Descriptions */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Project Details</h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Description *
              </label>
              <textarea
                required
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="Detailed project description..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Design Philosophy
              </label>
              <textarea
                value={formData.philosophy}
                onChange={(e) => setFormData(prev => ({ ...prev, philosophy: e.target.value }))}
                rows={3}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="Design philosophy and approach..."
              />
            </div>
          </div>
        </div>

        {/* Team & Collaborators */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Team & Collaborators</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-architect-gray-700">
                  Team Members
                </label>
                <button
                  type="button"
                  onClick={addTeamMember}
                  className="text-architect-accent hover:text-architect-accent/80 text-sm font-medium flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-3">
                {formData.team.map((member, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={member}
                      onChange={(e) => handleTeamChange(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                      placeholder="Team member name"
                    />
                    {formData.team.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTeamMember(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="block text-sm font-medium text-architect-gray-700">
                  Collaborators
                </label>
                <button
                  type="button"
                  onClick={addCollaborator}
                  className="text-architect-accent hover:text-architect-accent/80 text-sm font-medium flex items-center space-x-1"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add</span>
                </button>
              </div>
              <div className="space-y-3">
                {formData.collaborators.map((collaborator, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={collaborator}
                      onChange={(e) => handleCollaboratorChange(index, e.target.value)}
                      className="flex-1 px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                      placeholder="Collaborator name"
                    />
                    {formData.collaborators.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeCollaborator(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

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
            <span>{loading ? 'Saving...' : isEditing ? 'Update Project' : 'Create Project'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}