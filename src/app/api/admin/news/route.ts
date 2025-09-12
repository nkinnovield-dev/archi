import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import { NewsItem } from '@/types';

// In a real application, you would use a database
const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Sustainable Design Trends for 2024',
    slug: 'sustainable-design-trends-2024',
    date: '2024-01-15',
    excerpt: 'Exploring the latest trends in sustainable architecture and eco-friendly design practices.',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&h=600&fit=crop'
  },
  {
    id: '2',
    title: 'Award-Winning Urban Living Complex Completed',
    slug: 'award-winning-urban-living-complex',
    date: '2024-01-10',
    excerpt: 'Our latest residential project receives recognition for innovative community design.',
    content: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop'
  }
];

export async function GET(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  return NextResponse.json({ news: newsData });
}

export async function POST(request: NextRequest) {
  const auth = requireAuth(request);
  if ('error' in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const articleData: Omit<NewsItem, 'id'> = await request.json();
    
    const newArticle: NewsItem = {
      ...articleData,
      id: Date.now().toString(),
    };

    newsData.push(newArticle);

    return NextResponse.json({ article: newArticle }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create news article' },
      { status: 500 }
    );
  }
}