import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { ArrowLeft, MapPin, Calendar, User, Building, Ruler, Circle } from 'lucide-react';
import Link from 'next/link';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'under-construction': return 'text-blue-600';
      case 'planning': return 'text-orange-600';
      case 'competition': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen">
      {/* Back Navigation */}
      <div className="sticky top-16 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link 
            href="/" 
            className="flex items-center space-x-2 py-4 text-gray-600 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <section className="relative h-[70vh]">
        <Image
          src={project.images[0]}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-8 left-8 text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">{project.title}</h1>
          <div className="flex items-center space-x-4 text-lg">
            <span className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>{project.location}</span>
            </span>
            <span className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{project.year}</span>
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Project Description */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Project Overview</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                {project.description}
              </p>
              
              <h3 className="text-xl font-semibold mb-4">Design Philosophy</h3>
              <p className="text-gray-700 leading-relaxed">
                {project.philosophy}
              </p>
            </section>

            {/* Project Images */}
            <section>
              <h2 className="text-2xl font-bold mb-6">Gallery</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.images.slice(1).map((image, index) => (
                  <div key={index} className="relative aspect-[4/3] bg-gray-100">
                    <Image
                      src={image}
                      alt={`${project.title} - Image ${index + 2}`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Team & Collaborators */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">Design Team</h3>
                <ul className="space-y-2">
                  {project.team.map((member, index) => (
                    <li key={index} className="text-gray-700">{member}</li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-4">Collaborators</h3>
                <ul className="space-y-2">
                  {project.collaborators.map((collaborator, index) => (
                    <li key={index} className="text-gray-700">{collaborator}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Project Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-gray-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold mb-6">Project Details</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Client</p>
                    <p className="font-medium">{project.client}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Building className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Typology</p>
                    <p className="font-medium">{project.typology}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Ruler className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Size</p>
                    <p className="font-medium">{project.size}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Circle className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className={`font-medium capitalize ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Year</p>
                    <p className="font-medium">{project.year}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <p className="font-medium">{project.location}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}