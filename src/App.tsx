import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { NewArrivalCard } from './components/NewArrivalCard';
import { Footer } from './components/Footer';
import { Waves, Recycle, Hammer, RotateCcw, ArrowRight } from 'lucide-react';

export default function App() {
  const newArrivals = [
    {
      id: 1,
      name: "Ocean Breeze",
      price: "$189",
      image: "https://images.unsplash.com/photo-1648476603116-e35d99818731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28tZnJpZW5kbHklMjBzdXN0YWluYWJsZSUyMGV5ZWdsYXNzZXMlMjBmcmFtZXN8ZW58MXx8fHwxNzY5ODg5NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      name: "Forest Mist",
      price: "$209",
      image: "https://images.unsplash.com/photo-1760446031723-e03702a3386d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBleWV3ZWFyJTIwc3VzdGFpbmFibGUlMjBnbGFzc2VzfGVufDF8fHx8MTc2OTg4OTU3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      name: "Coastal Wave",
      price: "$199",
      image: "https://images.unsplash.com/photo-1761896895290-c2a2b5f4c862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ2xhc3NlcyUyMHByb2R1Y3QlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3Njk4ODk1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 4,
      name: "Earth Tone",
      price: "$219",
      image: "https://images.unsplash.com/photo-1732191814946-9036f914442a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwZXllZ2xhc3NlcyUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfHx8fDE3Njk4ODk1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div className="min-h-screen bg-white font-['Inter']">
      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div className="space-y-8">
            <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl lg:text-7xl text-[#2D3E2F] leading-tight">
              Style that preserves the Earth
            </h1>
            <p className="text-xl text-[#2D3E2F]/70 leading-relaxed">
              Handcrafted frames from 100% ocean-bound plastic. Every pair removes 2 pounds 
              of plastic from our oceans.
            </p>
            <div className="flex gap-4">
              <button className="px-8 py-4 bg-[#2D3E2F] text-white rounded-lg hover:bg-[#2D3E2F]/90 transition-colors duration-200 flex items-center gap-2">
                Shop Collection
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 border-2 border-[#2D3E2F] text-[#2D3E2F] rounded-lg hover:bg-[#E8E3D9] transition-colors duration-200">
                Our Story
              </button>
            </div>
          </div>

          {/* Right: Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-[#E8E3D9] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1648476603116-e35d99818731?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28tZnJpZW5kbHklMjBzdXN0YWluYWJsZSUyMGV5ZWdsYXNzZXMlMjBmcmFtZXN8ZW58MXx8fHwxNzY5ODg5NTcyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Sustainable eyewear"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#8B4513] rounded-2xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* New Arrivals Gallery */}
      <section className="py-20 bg-[#E8E3D9]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-['Playfair_Display'] text-4xl text-[#2D3E2F] mb-2">
                New Arrivals
              </h2>
              <p className="text-[#2D3E2F]/70">
                Fresh designs crafted with care
              </p>
            </div>
            <button className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200 flex items-center gap-2">
              View All
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Horizontal Scroll Container */}
          <div className="overflow-x-auto pb-4 -mx-6 px-6">
            <div className="flex gap-6">
              {newArrivals.map((product) => (
                <NewArrivalCard
                  key={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sales/Promo Block */}
      <section className="relative py-24 overflow-hidden">
        {/* Abstract Wave Pattern Background */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1731618796057-b07d334ce31c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwYWJzdHJhY3QlMjBwYXR0ZXJufGVufDF8fHx8MTc2OTg4OTU3M3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Wave pattern"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3E2F]/90 to-[#2D3E2F]/70"></div>

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <Waves className="w-16 h-16 text-[#8B4513] mx-auto mb-6" />
          <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-white mb-6">
            Give back to nature
          </h2>
          <p className="text-xl text-white/90 mb-8">
            10% of every purchase goes to ocean cleanup initiatives. 
            Together, we've removed over 50,000 pounds of plastic from our oceans.
          </p>
          <button className="px-8 py-4 bg-[#8B4513] text-white rounded-lg hover:bg-[#8B4513]/90 transition-colors duration-200">
            Learn About Our Impact
          </button>
        </div>
      </section>

      {/* Sustainability/About Block */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#2D3E2F] mb-6">
                Our Circular Journey
              </h2>
              <p className="text-lg text-[#2D3E2F]/70 leading-relaxed mb-8">
                From ocean to eyewear and back again. We've reimagined the entire lifecycle 
                of our products to create a truly sustainable system that benefits both 
                people and the planet.
              </p>
              <button className="text-[#2D3E2F] hover:text-[#8B4513] transition-colors duration-200 flex items-center gap-2">
                Explore Our Process
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Icons with Descriptions */}
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-[#E8E3D9] rounded-lg flex items-center justify-center group-hover:bg-[#8B4513] transition-colors duration-200">
                  <Recycle className="w-8 h-8 text-[#2D3E2F] group-hover:text-white transition-colors duration-200" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[#2D3E2F] mb-2">
                    1. Sourcing
                  </h3>
                  <p className="text-[#2D3E2F]/70">
                    We collect ocean-bound plastic before it reaches the sea, working with 
                    coastal communities worldwide.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-[#E8E3D9] rounded-lg flex items-center justify-center group-hover:bg-[#8B4513] transition-colors duration-200">
                  <Hammer className="w-8 h-8 text-[#2D3E2F] group-hover:text-white transition-colors duration-200" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[#2D3E2F] mb-2">
                    2. Crafting
                  </h3>
                  <p className="text-[#2D3E2F]/70">
                    Our artisans transform recycled materials into beautiful, durable frames 
                    using traditional techniques.
                  </p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-16 h-16 bg-[#E8E3D9] rounded-lg flex items-center justify-center group-hover:bg-[#8B4513] transition-colors duration-200">
                  <RotateCcw className="w-8 h-8 text-[#2D3E2F] group-hover:text-white transition-colors duration-200" />
                </div>
                <div>
                  <h3 className="font-['Playfair_Display'] text-xl text-[#2D3E2F] mb-2">
                    3. Recycling
                  </h3>
                  <p className="text-[#2D3E2F]/70">
                    When your frames reach end-of-life, send them back. We'll recycle them 
                    into new products.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Card (Focal Point) */}
      <section className="py-24 bg-[#E8E3D9]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#2D3E2F] mb-4">
              Featured: The Navigator
            </h2>
            <p className="text-lg text-[#2D3E2F]/70">
              Our most sustainable frame yet. Click "Material Transparency" to see what's inside.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <ProductCard
              image="https://images.unsplash.com/photo-1761896895290-c2a2b5f4c862?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwZ2xhc3NlcyUyMHByb2R1Y3QlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3Njk4ODk1NzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
              name="The Navigator"
              price="$229"
              featured={true}
            />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white border-t border-[#2D3E2F]/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-['Playfair_Display'] text-[#2D3E2F] mb-2">
                50,000+
              </div>
              <p className="text-[#2D3E2F]/70">Pounds of plastic removed</p>
            </div>
            <div>
              <div className="text-3xl font-['Playfair_Display'] text-[#2D3E2F] mb-2">
                100%
              </div>
              <p className="text-[#2D3E2F]/70">Recyclable materials</p>
            </div>
            <div>
              <div className="text-3xl font-['Playfair_Display'] text-[#2D3E2F] mb-2">
                Carbon Neutral
              </div>
              <p className="text-[#2D3E2F]/70">Shipping & production</p>
            </div>
            <div>
              <div className="text-3xl font-['Playfair_Display'] text-[#2D3E2F] mb-2">
                2 Year
              </div>
              <p className="text-[#2D3E2F]/70">Warranty on all frames</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
