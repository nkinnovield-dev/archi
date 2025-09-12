'use client';

import { useState } from 'react';
import { Save, Key, Globe, Mail } from 'lucide-react';

export default function Settings() {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'ARCHITECT',
    tagline: 'Innovative Design Solutions',
    description: 'Creating innovative architectural solutions that transform spaces and communities.',
    adminEmail: 'admin@archi-portfolio.com',
    contactEmail: 'contact@archi-portfolio.com',
    address: '123 Design Street, Architecture City, AC 12345',
    phone: '+1 (555) 123-4567',
    socialMedia: {
      instagram: '',
      twitter: '',
      linkedin: '',
      facebook: ''
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate save
    setTimeout(() => {
      alert('Settings saved successfully!');
      setLoading(false);
    }, 1000);
  };

  const handleSocialMediaChange = (platform: string, value: string) => {
    setSettings(prev => ({
      ...prev,
      socialMedia: {
        ...prev.socialMedia,
        [platform]: value
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-architect-gray-900">Settings</h1>
        <p className="text-architect-gray-600">Configure your site settings and preferences</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Site Information */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Globe className="h-5 w-5 text-architect-accent" />
            <h2 className="text-lg font-semibold text-architect-gray-900">Site Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Site Name
              </label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings(prev => ({ ...prev, siteName: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings(prev => ({ ...prev, tagline: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              />
            </div>
          </div>
          <div className="mt-6">
            <label className="block text-sm font-medium text-architect-gray-700 mb-2">
              Site Description
            </label>
            <textarea
              value={settings.description}
              onChange={(e) => setSettings(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Mail className="h-5 w-5 text-architect-accent" />
            <h2 className="text-lg font-semibold text-architect-gray-900">Contact Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Admin Email
              </label>
              <input
                type="email"
                value={settings.adminEmail}
                onChange={(e) => setSettings(prev => ({ ...prev, adminEmail: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Contact Email
              </label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings(prev => ({ ...prev, contactEmail: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={settings.phone}
                onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
              />
            </div>
          </div>
          <div className="mt-6">
            <label className="block text-sm font-medium text-architect-gray-700 mb-2">
              Address
            </label>
            <textarea
              value={settings.address}
              onChange={(e) => setSettings(prev => ({ ...prev, address: e.target.value }))}
              rows={2}
              className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
            />
          </div>
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
          <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Social Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Instagram
              </label>
              <input
                type="url"
                value={settings.socialMedia.instagram}
                onChange={(e) => handleSocialMediaChange('instagram', e.target.value)}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="https://instagram.com/yourprofile"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Twitter
              </label>
              <input
                type="url"
                value={settings.socialMedia.twitter}
                onChange={(e) => handleSocialMediaChange('twitter', e.target.value)}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="https://twitter.com/yourprofile"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                LinkedIn
              </label>
              <input
                type="url"
                value={settings.socialMedia.linkedin}
                onChange={(e) => handleSocialMediaChange('linkedin', e.target.value)}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="https://linkedin.com/in/yourprofile"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-architect-gray-700 mb-2">
                Facebook
              </label>
              <input
                type="url"
                value={settings.socialMedia.facebook}
                onChange={(e) => handleSocialMediaChange('facebook', e.target.value)}
                className="w-full px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
                placeholder="https://facebook.com/yourpage"
              />
            </div>
          </div>
        </div>

        {/* Security Note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Key className="h-5 w-5 text-yellow-600" />
            <h3 className="text-sm font-medium text-yellow-900">Security Note</h3>
          </div>
          <p className="text-sm text-yellow-800">
            For production use, please change the default admin credentials and set up proper environment variables for JWT secrets.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="bg-architect-accent text-architect-black px-6 py-2 rounded-lg font-medium hover:bg-architect-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{loading ? 'Saving...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}