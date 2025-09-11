export default function Footer() {
  return (
    <footer className="bg-architect-black text-architect-white section-padding">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          <div className="md:col-span-2">
            <h3 className="font-display text-4xl font-normal mb-8 text-architect-accent">ARCHITECT</h3>
            <p className="body-elegant text-lg text-architect-gray-300 leading-elegant max-w-2xl">
              We are a collective of architects, designers, and visionaries committed to creating 
              exceptional spaces that respond to human needs and environmental challenges with 
              precision and poetry.
            </p>
            <div className="elegant-divider w-24 mt-8"></div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h4 className="heading-primary text-lg mb-6 text-architect-white">CONTACT</h4>
              <div className="space-y-3 body-elegant text-architect-gray-300">
                <p>123 Architecture Street</p>
                <p>Design City, DC 12345</p>
                <p className="mt-4">+1 (555) 123-4567</p>
                <p>hello@architect.com</p>
              </div>
            </div>
            
            <div>
              <h4 className="heading-primary text-lg mb-6 text-architect-white">CONNECT</h4>
              <div className="space-y-3 body-elegant text-architect-gray-300">
                <a href="#" className="block hover:text-architect-accent transition-colors duration-300">Instagram</a>
                <a href="#" className="block hover:text-architect-accent transition-colors duration-300">LinkedIn</a>
                <a href="#" className="block hover:text-architect-accent transition-colors duration-300">Behance</a>
                <a href="#" className="block hover:text-architect-accent transition-colors duration-300">Dezeen</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-architect-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase">
              &copy; {new Date().getFullYear()} Architect Studio. All rights reserved.
            </p>
            <p className="font-primary text-xs tracking-wider text-architect-gray-500 uppercase">
              Excellence in Design Since 2010
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}