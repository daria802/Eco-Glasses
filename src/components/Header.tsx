import { Search, Heart, ShoppingCart } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#2D3E2F]/10">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="font-['Playfair_Display'] text-2xl text-[#2D3E2F] tracking-tight">
              EcoVision
            </h1>
          </div>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#shop" 
              className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
            >
              Shop
            </a>
            <a 
              href="#materials" 
              className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
            >
              Materials
            </a>
            <a 
              href="#impact" 
              className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
            >
              Impact
            </a>
            <a 
              href="#blog" 
              className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
            >
              Blog
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button 
              className="p-2 text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button 
              className="p-2 text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </button>
            <button 
              className="p-2 text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200 relative"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-[#8B4513] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                3
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
