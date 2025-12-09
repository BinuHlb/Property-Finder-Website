import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, Flame, Home, Bed, Moon, Sun, Key, ShoppingBag } from "lucide-react";
import { AnimatedCityScene } from "./AnimatedCityScene";

interface HeroSectionProps {
  onSearch: (filters: SearchFilters) => void;
  darkMode: boolean;
}

export interface SearchFilters {
  location: string;
  propertyType: string;
  priceRange: string;
  searchQuery: string;
  bedrooms: string;
  listingType: "buy" | "rent";
}

export function HeroSection({ onSearch, darkMode }: HeroSectionProps) {
  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [listingType, setListingType] = useState<"buy" | "rent">("rent");
  const [propertyType, setPropertyType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const heroRef = useRef<HTMLDivElement>(null);

  // Reset price range when listing type changes
  useEffect(() => {
    setPriceRange("");
  }, [listingType]);

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.style.height = '63vh';
    }
  }, []);

  const handleSearch = () => {
    onSearch({ 
      location, 
      propertyType, 
      priceRange, 
      searchQuery: "",
      bedrooms,
      listingType
    });
  };

  return (
    <div 
      ref={heroRef}
      className="relative  overflow-hidden  transition-all duration-700" 
      style={{ 
        background: darkMode 
          ? 'linear-gradient(to bottom, #0F172A 0%, #1E293B 100%)' 
          : 'linear-gradient(to bottom, #E8EDF2 0%, #F5F7FA 100%)' 
      }}
    >
      {/* Background Animation Layer - Top Aligned */}
      <div className="absolute top-0 left-0 right-0 z-0 pointer-events-none">
        <AnimatedCityScene nightMode={darkMode} />
      </div>

      {/* Content Layer - Title and Filter with Vertical Center Alignment */}
      <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl mx-auto">
          <div className="max-w-5xl mx-auto text-center" style={{ paddingTop: '110px' }}>
            {/* Badge */}
            <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 shadow-sm transition-colors duration-300 ${
              darkMode ? 'bg-slate-700 text-orange-300' : 'bg-white text-gray-700'
            }`}>
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm">For Sale</span>
            </div>
            
            {/* Title */}
            <h1 className={`text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Ari Maximally
            </h1>
            
            {/* Property Details */}
            <div className={`flex flex-wrap items-center justify-center gap-4 text-sm mb-8 transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              <div className="flex items-center gap-2">
                <span>105 M²</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-400"></div>
              <div className="flex items-center gap-2">
                <span>$3,800 / Monthly</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-400"></div>
              <div className="flex items-center gap-2">
                <span>$20K for Mortgage</span>
              </div>
            </div>

            {/* Search Form */}
            <div className={`rounded-2xl shadow-lg p-4 max-w-5xl mx-auto transition-colors duration-300 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              {/* Buy/Rent Toggle */}
              <div className="flex gap-2 mb-4 justify-start">
                <button
                  onClick={() => {
                    setListingType("rent");
                    setPriceRange("");
                  }}
                  className={`py-2 px-3 rounded-lg text-sm transition-all flex items-center gap-2 ${
                    listingType === "rent"
                      ? darkMode 
                        ? "text-white"
                        : "text-gray-900"
                      : darkMode
                        ? "text-gray-400 hover:text-gray-300"
                        : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Key className={`w-4 h-4 transition-all ${
                    listingType === "rent" ? "text-blue-500" : darkMode ? "text-gray-500" : "text-gray-400"
                  }`} />
                  Rent
                </button>
                <button
                  onClick={() => {
                    setListingType("buy");
                    setPriceRange("");
                  }}
                  className={`py-2 px-3 rounded-lg text-sm transition-all flex items-center gap-2 ${
                    listingType === "buy"
                      ? darkMode 
                        ? "text-white"
                        : "text-gray-900"
                      : darkMode
                        ? "text-gray-400 hover:text-gray-300"
                        : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <ShoppingBag className={`w-4 h-4 transition-all ${
                    listingType === "buy" ? "text-blue-500" : darkMode ? "text-gray-500" : "text-gray-400"
                  }`} />
                  Buy
                </button>
              </div>

              {/* Main Search Row */}
              <div className="flex flex-col lg:flex-row gap-3">
                {/* Location Input */}
                <div className="flex-1 relative">
                  <MapPin className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  <input
                    type="text"
                    placeholder="Location..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all border-0 ${
                      darkMode 
                        ? 'bg-slate-700 text-white placeholder-gray-400 focus:bg-slate-600' 
                        : 'bg-gray-50 text-gray-900 focus:bg-white'
                    }`}
                  />
                </div>

                {/* Property Type */}
                <div className="relative">
                  <Home className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className={`w-full lg:w-48 pl-12 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all border-0 appearance-none cursor-pointer ${
                      darkMode 
                        ? 'bg-slate-700 text-white focus:bg-slate-600' 
                        : 'bg-gray-50 text-gray-900 focus:bg-white'
                    }`}
                  >
                    <option value="">Property Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>

                {/* Bedrooms */}
                <div className="relative">
                  <Bed className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                  <select
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className={`w-full lg:w-40 pl-12 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all border-0 appearance-none cursor-pointer ${
                      darkMode 
                        ? 'bg-slate-700 text-white focus:bg-slate-600' 
                        : 'bg-gray-50 text-gray-900 focus:bg-white'
                    }`}
                  >
                    <option value="">Bedrooms</option>
                    <option value="1">1 Bed</option>
                    <option value="2">2 Beds</option>
                    <option value="3">3 Beds</option>
                    <option value="4">4 Beds</option>
                    <option value="5+">5+ Beds</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="relative">
                  <span className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-400'}`}>$</span>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className={`w-full lg:w-44 pl-10 pr-4 py-3.5 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all border-0 appearance-none cursor-pointer ${
                      darkMode 
                        ? 'bg-slate-700 text-white focus:bg-slate-600' 
                        : 'bg-gray-50 text-gray-900 focus:bg-white'
                    }`}
                  >
                    <option value="">
                      {listingType === "rent" ? "Monthly Rent" : "Purchase Price"}
                    </option>
                    {listingType === "rent" ? (
                      <>
                        <option value="0-1000">$0 - $1,000</option>
                        <option value="1000-2000">$1,000 - $2,000</option>
                        <option value="2000-3000">$2,000 - $3,000</option>
                        <option value="3000-5000">$3,000 - $5,000</option>
                        <option value="5000-7000">$5,000 - $7,000</option>
                        <option value="7000+">$7,000+</option>
                      </>
                    ) : (
                      <>
                        <option value="0-200000">$0 - $200K</option>
                        <option value="200000-400000">$200K - $400K</option>
                        <option value="400000-600000">$400K - $600K</option>
                        <option value="600000-800000">$600K - $800K</option>
                        <option value="800000-1000000">$800K - $1M</option>
                        <option value="1000000+">$1M+</option>
                      </>
                    )}
                  </select>
                </div>

                {/* Search Button */}
                <button
                  onClick={handleSearch}
                  className={`py-3.5 px-8 rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap shadow-sm ${
                    darkMode 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  <Search className="w-5 h-5" />
                  <span>
                    {listingType === "rent" ? "Search for Rent" : "Search for Sale"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
