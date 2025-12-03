import { Heart, MapPin, Maximize, Bed, Bath, Flame } from "lucide-react";
import { useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  featured?: boolean;
  forRent?: boolean;
}

interface PropertyCardProps {
  property: Property;
  darkMode?: boolean;
  isHighlighted?: boolean;
}

export function PropertyCard({ property, darkMode = false, isHighlighted = false }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [showHighlight, setShowHighlight] = useState(false);

  // Trigger highlight animation when isHighlighted changes
  useEffect(() => {
    if (isHighlighted) {
      setShowHighlight(true);
      const timer = setTimeout(() => setShowHighlight(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isHighlighted]);

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`;
    }
    if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div 
      className={`rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-500 group ${
        darkMode ? 'bg-slate-800' : 'bg-white'
      } ${
        showHighlight
          ? darkMode
            ? 'ring-4 ring-blue-500 ring-offset-2 ring-offset-slate-900 scale-[1.03] shadow-2xl shadow-blue-500/20'
            : 'ring-4 ring-blue-500 ring-offset-2 ring-offset-white scale-[1.03] shadow-2xl shadow-blue-500/30'
          : ''
      }`}
      style={showHighlight ? { animation: 'highlightPulse 0.6s ease-in-out' } : {}}
    >
      {/* Image Container */}
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <ImageWithFallback
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2.5 rounded-full hover:bg-white transition-colors shadow-sm"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? "fill-red-500 text-red-500" : "text-gray-700"
            }`}
          />
        </button>

        {/* Featured Badge */}
        {property.featured && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-xs text-gray-900">Hot</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="mb-4">
          <h3 className={`mb-2 line-clamp-1 transition-colors duration-300 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {property.title}
          </h3>
          <div className={`flex items-center text-sm mb-3 transition-colors duration-300 ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <MapPin className="w-4 h-4 mr-1.5 flex-shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>
          
          <div className={`text-2xl mb-1 transition-colors duration-300 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            {formatPrice(property.price)}
            {property.forRent && <span className={`text-base transition-colors duration-300 ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>/mo</span>}
          </div>
        </div>

        {/* Property Details */}
        <div className={`flex items-center gap-4 pb-5 mb-5 border-t pt-4 transition-colors duration-300 ${
          darkMode ? 'border-slate-700' : 'border-gray-100'
        }`}>
          <div className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <Bed className="w-4 h-4" />
            <span>{property.bedrooms}</span>
          </div>
          <div className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <Bath className="w-4 h-4" />
            <span>{property.bathrooms}</span>
          </div>
          <div className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <Maximize className="w-4 h-4" />
            <span>{property.area} m²</span>
          </div>
        </div>

        {/* Book Button */}
        <button className={`w-full py-3 rounded-xl transition-colors ${
          darkMode 
            ? 'bg-blue-600 text-white hover:bg-blue-700' 
            : 'bg-gray-900 text-white hover:bg-gray-800'
        }`}>
          Book Now
        </button>
      </div>
    </div>
  );
}
