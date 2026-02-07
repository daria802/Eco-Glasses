import { Instagram, Facebook, Twitter, Leaf } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#2D3E2F] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Column 1: Mission Statement */}
          <div>
            <h3 className="font-['Playfair_Display'] text-2xl mb-4 flex items-center gap-2">
              <Leaf className="w-6 h-6 text-[#8B4513]" />
              EcoVision
            </h3>
            <p className="text-white/80 leading-relaxed">
              We craft eyewear that doesn't cost the Earth. Every frame tells a story of 
              sustainability, innovation, and conscious design.
            </p>
            <div className="flex gap-4 mt-6">
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8B4513] transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8B4513] transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#8B4513] transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Customer Care */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Customer Care</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Virtual Try-On Help
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Warranty
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Sustainability Links */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Sustainability</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Our Impact Report
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Ocean Cleanup Initiative
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Material Sourcing
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Recycling Program
                </a>
              </li>
              <li>
                <a href="#" className="text-white/80 hover:text-white transition-colors duration-200">
                  Carbon Neutral Shipping
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-['Playfair_Display'] text-lg mb-4">Join the Tribe</h4>
            <p className="text-white/80 mb-4">
              Get sustainable style tips and exclusive offers straight to your inbox.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#8B4513] transition-all duration-200"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-[#8B4513] text-white rounded-lg hover:bg-[#8B4513]/90 transition-colors duration-200"
              >
                Join the Tribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            © 2026 EcoVision. All rights reserved. Crafted with care for the planet.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
