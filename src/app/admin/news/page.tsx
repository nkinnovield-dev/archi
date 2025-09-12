'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Search,
  Calendar
} from 'lucide-react';
import { NewsItem } from '@/types';

export default function NewsManagement() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/admin/news');
      if (response.ok) {
        const data = await response.json();
        setNews(data.news);
      }
    } catch (error) {
      console.error('Failed to fetch news:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await fetch(`/api/admin/news/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setNews(news.filter(n => n.id !== id));
      } else {
        alert('Failed to delete article');
      }
    } catch (error) {
      alert('Failed to delete article');
    }
  };

  const filteredNews = news.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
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
          <h1 className="text-2xl font-bold text-architect-gray-900">News & Articles</h1>
          <p className="text-architect-gray-600">Manage your news articles and blog posts</p>
        </div>
        <Link
          href="/admin/news/new"
          className="bg-architect-accent text-architect-black px-4 py-2 rounded-lg font-medium hover:bg-architect-accent/90 transition-colors inline-flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Article</span>
        </Link>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-architect-gray-400" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-architect-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-architect-accent focus:border-transparent"
          />
        </div>
      </div>

      {/* Articles List */}
      <div className="space-y-4">
        {filteredNews.map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-lg shadow-sm border border-architect-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start space-x-4">
              {article.image && (
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-architect-gray-900 mb-2">
                  {article.title}
                </h3>
                <p className="text-sm text-architect-gray-600 mb-3 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center space-x-4 text-sm text-architect-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(article.date).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2 flex-shrink-0">
                <Link
                  href={`/admin/news/${article.id}`}
                  className="p-2 text-architect-gray-600 hover:text-architect-accent hover:bg-architect-gray-50 rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit className="h-4 w-4" />
                </Link>
                <Link
                  href={`/news/${article.slug}`}
                  target="_blank"
                  className="p-2 text-architect-gray-600 hover:text-architect-accent hover:bg-architect-gray-50 rounded-lg transition-colors"
                  title="View"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <button
                  onClick={() => handleDelete(article.id)}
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

      {filteredNews.length === 0 && (
        <div className="text-center py-12">
          <p className="text-architect-gray-500">No articles found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}