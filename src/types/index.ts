export interface Project {
  id: string;
  title: string;
  slug: string;
  location: string;
  year: number;
  client: string;
  typology: string;
  size: string;
  status: 'completed' | 'under-construction' | 'planning' | 'competition';
  images: string[];
  description: string;
  philosophy: string;
  team: string[];
  collaborators: string[];
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  email?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  image?: string;
}