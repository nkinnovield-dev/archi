import Image from 'next/image';
import Link from 'next/link';

const newsItems = [
  {
    id: '1',
    title: 'Urban Living Complex Wins Architecture Award',
    slug: 'urban-living-complex-wins-award',
    date: '2024-01-15',
    excerpt: 'Our Urban Living Complex project has been recognized with the prestigious Green Architecture Award for its innovative approach to sustainable urban development.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop',
  },
  {
    id: '2',
    title: 'New Partnership with Sustainable Materials Lab',
    slug: 'sustainable-materials-partnership',
    date: '2024-01-10',
    excerpt: 'We are excited to announce our collaboration with the Sustainable Materials Lab to develop innovative, eco-friendly building materials for future projects.',
    image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=500&fit=crop',
  },
  {
    id: '3',
    title: 'Speaking at Global Architecture Summit',
    slug: 'global-architecture-summit-2024',
    date: '2024-01-05',
    excerpt: 'Our Principal Architect will be presenting on "The Future of Sustainable Urban Design" at this year\'s Global Architecture Summit in Copenhagen.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=500&fit=crop',
  },
  {
    id: '4',
    title: 'Cultural Arts Center Construction Begins',
    slug: 'cultural-arts-center-construction',
    date: '2023-12-20',
    excerpt: 'Ground has been broken on our Cultural Arts Center project in Barcelona, marking the beginning of an exciting new chapter for the local arts community.',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=500&fit=crop',
  },
  {
    id: '5',
    title: 'Team Expansion: Welcome New Architects',
    slug: 'team-expansion-2023',
    date: '2023-12-15',
    excerpt: 'We are thrilled to welcome three talented new architects to our team, bringing expertise in computational design and sustainable architecture.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
  },
  {
    id: '6',
    title: 'Published: Sustainable Architecture in Urban Environments',
    slug: 'sustainable-architecture-publication',
    date: '2023-12-01',
    excerpt: 'Our research on sustainable architecture practices has been published in the International Journal of Environmental Design.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop',
  },
];

export default function News() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">News & Updates</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Stay updated with our latest projects, awards, partnerships, and insights 
              into the world of contemporary architecture.
            </p>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsItems.map((item, index) => (
              <article key={item.id} className="group">
                <Link href={`/news/${item.slug}`}>
                  <div className="relative aspect-[4/3] mb-4 overflow-hidden bg-gray-100">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <time className="text-sm text-gray-500">
                      {new Date(item.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </time>
                    
                    <h2 className="text-xl font-semibold text-black group-hover:text-gray-700 transition-colors">
                      {item.title}
                    </h2>
                    
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.excerpt}
                    </p>
                    
                    <div className="pt-2">
                      <span className="text-black font-medium text-sm group-hover:underline">
                        Read More →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}