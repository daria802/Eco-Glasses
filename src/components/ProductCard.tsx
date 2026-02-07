import { useState } from 'react';
import { Camera, Info } from 'lucide-react';

interface ProductCardProps {
  image: string;
  name: string;
  price: string;
  featured?: boolean;
}

export function ProductCard({ image, name, price, featured = false }: ProductCardProps) {
  const [showMaterialBreakdown, setShowMaterialBreakdown] = useState(false);

  const materials = [
    { name: 'Recycled Ocean Plastic', percentage: 70, color: '#4A90A4' },
    { name: 'Bio-nylon', percentage: 20, color: '#8B4513' },
    { name: 'Stainless Steel', percentage: 10, color: '#A8A8A8' }
  ];

  return (
    <div className={`relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${featured ? 'md:col-span-2' : ''}`}>
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-[#E8E3D9]">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        
        {/* Material Transparency Toggle - Only on featured card */}
        {featured && (
          <button
            onClick={() => setShowMaterialBreakdown(!showMaterialBreakdown)}
            className={`absolute top-4 right-4 px-4 py-2 rounded-lg transition-all duration-200 flex items-center gap-2 ${
              showMaterialBreakdown 
                ? 'bg-[#2D3E2F] text-white' 
                : 'bg-white/90 text-[#2D3E2F] hover:bg-white'
            }`}
          >
            <Info className="w-4 h-4" />
            Material Transparency
          </button>
        )}

        {/* Material Breakdown Overlay */}
        {featured && showMaterialBreakdown && (
          <div className="absolute inset-0 bg-[#2D3E2F]/95 backdrop-blur-sm p-6 flex flex-col justify-center animate-in fade-in duration-200">
            <h3 className="text-white mb-6 font-['Playfair_Display'] text-2xl">
              Material Breakdown
            </h3>
            <div className="space-y-4">
              {materials.map((material) => (
                <div key={material.name}>
                  <div className="flex justify-between text-white mb-2">
                    <span>{material.name}</span>
                    <span>{material.percentage}%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${material.percentage}%`,
                        backgroundColor: material.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-white/80 mt-6 text-sm">
              All materials are sustainably sourced and certified by Ocean Conservancy
            </p>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className="inline-block px-3 py-1 bg-[#E8E3D9] text-[#2D3E2F] rounded-full text-sm mb-2">
              Bio-acetate
            </span>
            <h3 className="font-['Playfair_Display'] text-xl text-[#2D3E2F]">
              {name}
            </h3>
          </div>
          <p className="text-lg text-[#2D3E2F]">{price}</p>
        </div>

        <div className="flex gap-3">
          {featured && (
            <button className="flex-1 px-6 py-3 bg-[#2D3E2F] text-white rounded-lg hover:bg-[#2D3E2F]/90 transition-colors duration-200 flex items-center justify-center gap-2">
              <Camera className="w-4 h-4" />
              Virtual Try-On
            </button>
          )}
          <button className={`${featured ? 'flex-1' : 'w-full'} px-6 py-3 bg-[#8B4513] text-white rounded-lg hover:bg-[#8B4513]/90 transition-colors duration-200`}>
            Quick Add
          </button>
        </div>
      </div>
    </div>
  );
}
