import { Plus } from 'lucide-react';

interface NewArrivalCardProps {
  image: string;
  name: string;
  price: string;
}

export function NewArrivalCard({ image, name, price }: NewArrivalCardProps) {
  return (
    <div className="flex-shrink-0 w-72 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
      <div className="relative aspect-square overflow-hidden bg-[#E8E3D9]">
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Floating Quick Add Button */}
        <button className="absolute bottom-4 right-4 w-12 h-12 bg-[#8B4513] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 hover:bg-[#2D3E2F] shadow-lg">
          <Plus className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-4">
        <span className="inline-block px-2 py-1 bg-[#E8E3D9] text-[#2D3E2F] rounded text-xs mb-2">
          Bio-acetate
        </span>
        <h4 className="font-['Playfair_Display'] text-lg text-[#2D3E2F] mb-1">
          {name}
        </h4>
        <p className="text-[#2D3E2F]">{price}</p>
      </div>
    </div>
  );
}
