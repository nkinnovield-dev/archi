import Image from 'next/image';
import { teamMembers } from '@/data/team';
import { Mail } from 'lucide-react';

export default function People() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">Our Team</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Meet the talented individuals who bring our architectural visions to life. 
              Each member contributes unique expertise and passion to create exceptional spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="group">
                <div className="relative aspect-square mb-6 overflow-hidden bg-gray-100">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-black">{member.name}</h3>
                    <p className="text-gray-600">{member.role}</p>
                  </div>
                  
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                  
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center space-x-2 text-black hover:text-gray-600 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span className="text-sm">Contact</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
          <p className="text-lg text-gray-600 mb-8">
            We&apos;re always looking for talented architects, designers, and creative thinkers 
            to join our growing team. If you&apos;re passionate about innovative design and 
            sustainable architecture, we&apos;d love to hear from you.
          </p>
          <a
            href="/contact"
            className="inline-block bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}