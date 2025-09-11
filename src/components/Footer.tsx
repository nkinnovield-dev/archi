export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">ARCHITECT</h3>
            <p className="text-gray-300 leading-relaxed">
              Creating innovative architectural solutions that transform spaces and communities.
              Our designs focus on sustainability, functionality, and aesthetic excellence.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">CONTACT</h4>
            <div className="space-y-2 text-gray-300">
              <p>123 Architecture Street</p>
              <p>Design City, DC 12345</p>
              <p>+1 (555) 123-4567</p>
              <p>hello@architect.com</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">FOLLOW</h4>
            <div className="space-y-2 text-gray-300">
              <a href="#" className="block hover:text-white transition-colors">Instagram</a>
              <a href="#" className="block hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="block hover:text-white transition-colors">Twitter</a>
              <a href="#" className="block hover:text-white transition-colors">Behance</a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} ARCHITECT. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}