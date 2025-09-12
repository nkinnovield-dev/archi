'use client';

import { useState } from 'react';
import { Upload, Image as ImageIcon, ExternalLink, Copy } from 'lucide-react';

export default function MediaManagement() {
  const [uploadedUrl, setUploadedUrl] = useState('');

  const handleUpload = () => {
    // Placeholder for future file upload functionality
    alert('File upload functionality would be implemented here with a service like Cloudinary, AWS S3, or similar.');
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    alert('URL copied to clipboard!');
  };

  const sampleImages = [
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&h=300&fit=crop'
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-architect-gray-900">Media Library</h1>
        <p className="text-architect-gray-600">Manage your images and media files</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
        <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Upload Media</h2>
        <div 
          onClick={handleUpload}
          className="border-2 border-dashed border-architect-gray-300 rounded-lg p-8 text-center hover:border-architect-accent hover:bg-architect-gray-50 transition-colors cursor-pointer"
        >
          <Upload className="h-12 w-12 text-architect-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-architect-gray-900 mb-2">Upload Files</h3>
          <p className="text-architect-gray-600">
            Click to upload images, or drag and drop files here
          </p>
          <p className="text-sm text-architect-gray-500 mt-2">
            Supports: JPG, PNG, GIF up to 10MB
          </p>
        </div>
      </div>

      {/* Manual URL Input */}
      <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
        <h2 className="text-lg font-semibold text-architect-gray-900 mb-4">Add Image URL</h2>
        <div className="flex space-x-3">
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={uploadedUrl}
            onChange={(e) => setUploadedUrl(e.target.value)}
            className="flex-1 px-3 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
          />
          <button
            onClick={() => copyToClipboard(uploadedUrl)}
            disabled={!uploadedUrl}
            className="px-4 py-2 bg-architect-accent text-architect-black rounded-lg hover:bg-architect-accent/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Copy className="h-4 w-4" />
            <span>Copy</span>
          </button>
        </div>
      </div>

      {/* Sample Images Gallery */}
      <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-architect-gray-900">Sample Images</h2>
          <span className="text-sm text-architect-gray-500">Click to copy URL</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {sampleImages.map((imageUrl, index) => (
            <div 
              key={index}
              onClick={() => copyToClipboard(imageUrl)}
              className="relative group cursor-pointer rounded-lg overflow-hidden border border-architect-gray-200 hover:border-architect-accent transition-colors"
            >
              <div className="aspect-[4/3] bg-architect-gray-100">
                <img
                  src={imageUrl}
                  alt={`Sample ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 flex items-center justify-center transition-all">
                <div className="opacity-0 group-hover:opacity-100 bg-white rounded-full p-2">
                  <Copy className="h-4 w-4 text-architect-gray-700" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-sm font-medium text-blue-900 mb-2">💡 Tips for using images</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Use high-quality images (at least 1200px wide for project images)</li>
          <li>• Optimize images for web (use services like TinyPNG to reduce file size)</li>
          <li>• For best performance, consider using a CDN like Cloudinary or AWS S3</li>
          <li>• Maintain consistent aspect ratios for project galleries</li>
        </ul>
      </div>
    </div>
  );
}