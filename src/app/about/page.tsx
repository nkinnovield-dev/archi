import Image from 'next/image';

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-8">About Us</h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are a forward-thinking architecture firm dedicated to creating innovative, 
              sustainable, and meaningful spaces that enhance the human experience.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Architecture is not just about creating buildings—it&apos;s about crafting experiences, 
              fostering communities, and responding to the evolving needs of our world. We believe 
              that great design has the power to inspire, heal, and bring people together.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Our approach combines cutting-edge technology with timeless design principles, 
              always keeping sustainability and human well-being at the forefront of every decision.
            </p>
            <p className="text-gray-700 leading-relaxed">
              From intimate residential spaces to large-scale urban developments, we strive to 
              create architecture that is both innovative and deeply rooted in context.
            </p>
          </div>
          
          <div className="relative h-96">
            <Image
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
              alt="Our office"
              fill
              className="object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Values */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                S
              </div>
              <h3 className="text-xl font-semibold mb-4">Sustainability</h3>
              <p className="text-gray-600">
                Every project is designed with environmental impact in mind, using sustainable 
                materials and energy-efficient systems.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                I
              </div>
              <h3 className="text-xl font-semibold mb-4">Innovation</h3>
              <p className="text-gray-600">
                We embrace new technologies and methodologies to push the boundaries of 
                architectural possibility.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                C
              </div>
              <h3 className="text-xl font-semibold mb-4">Community</h3>
              <p className="text-gray-600">
                Our designs strengthen communities by creating spaces that encourage 
                interaction and collaboration.
              </p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section>
          <h2 className="text-3xl font-bold mb-12 text-center">Our Process</h2>
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold">
                1
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">Discovery & Research</h3>
                <p className="text-gray-600">
                  We begin every project by deeply understanding the site, context, client needs, 
                  and community requirements through comprehensive research and analysis.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold">
                2
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">Concept Development</h3>
                <p className="text-gray-600">
                  Through collaborative workshops and iterative design sessions, we develop 
                  concepts that respond to project goals while pushing creative boundaries.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold">
                3
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">Design Development</h3>
                <p className="text-gray-600">
                  Using advanced 3D modeling and simulation tools, we refine the design to 
                  optimize performance, sustainability, and user experience.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold">
                4
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-3">Implementation</h3>
                <p className="text-gray-600">
                  We work closely with contractors and specialists to ensure that the built 
                  result matches our design vision and quality standards.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}