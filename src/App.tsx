import { useState, useEffect, useMemo } from "react";
import { Header } from "./components/Header";
import { HeroSection, SearchFilters } from "./components/HeroSection";
import { PropertyCard, Property } from "./components/PropertyCard";
import { FilterSection } from "./components/FilterSection";
import { Footer } from "./components/Footer";
import { Shield, Award, Users, Phone } from "lucide-react";
import { usePropertyFilters } from "./hooks/usePropertyFilters";
import { NotFoundIllustration } from "./components/NotFoundIllustration";

// Mock property data
const mockProperties: Property[] = [
  {
    id: 1,
    title: "Sunglow Building",
    location: "Miami Beach, Florida",
    price: 3700,
    type: "apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: 105,
    image: "https://images.unsplash.com/photo-1756435292384-1bf32eff7baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHJlYWwlMjBlc3RhdGV8ZW58MXx8fHwxNzY0NTg5MTMxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true,
    forRent: false,
  },
  {
    id: 2,
    title: "praszo Maximally",
    location: "Downtown, New York, NY",
    price: 3800,
    type: "apartment",
    bedrooms: 4,
    bathrooms: 3,
    area: 105,
    image: "https://images.unsplash.com/photo-1764222233275-87dc016c11dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZlc3RtZW50JTIwcHJvcGVydHklMjBidWlsZGluZ3xlbnwxfHx8fDE3NjQ2NjUxMzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true,
    forRent: true,
  },
  {
    id: 3,
    title: "Masterpiece Hall Complex",
    location: "Seattle, Washington",
    price: 2300,
    type: "apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    image: "https://images.unsplash.com/photo-1742108351840-8164e19f8ba9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNpZGVudGlhbCUyMGFwYXJ0bWVudCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDU3NjcwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: false,
    forRent: true,
  },
  {
    id: 4,
    title: "Premium Residence",
    location: "Los Angeles, CA",
    price: 1250000,
    type: "villa",
    bedrooms: 5,
    bathrooms: 4,
    area: 250,
    image: "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc2NDYwOTM0OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: true,
    forRent: false,
  },
  {
    id: 5,
    title: "Modern Skyline Suite",
    location: "Chicago, Illinois",
    price: 4200,
    type: "penthouse",
    bedrooms: 4,
    bathrooms: 3,
    area: 120,
    image: "https://images.unsplash.com/photo-1642976975710-1d8890dbf5ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwZW50aG91c2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NjQ1Nzc3ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: false,
    forRent: true,
  },
  {
    id: 6,
    title: "Urban Living Space",
    location: "Brooklyn, New York",
    price: 850000,
    type: "townhouse",
    bedrooms: 3,
    bathrooms: 2,
    area: 95,
    image: "https://images.unsplash.com/photo-1656712193274-d391a185fde6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3duaG91c2UlMjBleHRlcmlvcnxlbnwxfHx8fDE3NjQ2MzI1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    featured: false,
    forRent: false,
  },
];

function App() {
  const [properties] = useState<Property[]>(mockProperties);
  const [sortBy, setSortBy] = useState("featured");
  const [darkMode, setDarkMode] = useState(false);
  const [highlightedPropertyIds, setHighlightedPropertyIds] = useState<Set<number>>(new Set());
  const [justSearched, setJustSearched] = useState(false);

  // Use the custom filter hook
  const {
    filteredProperties,
    filterState,
    activeFilterCount,
    applyFilters,
    clearFilters,
    hasActiveFilters,
  } = usePropertyFilters({ properties });

  // Handle search from hero section
  const handleSearch = (filters: SearchFilters) => {
    applyFilters({
      location: filters.location,
      propertyType: filters.propertyType,
      priceRange: filters.priceRange,
      searchQuery: filters.searchQuery,
      bedrooms: filters.bedrooms || "",
      listingType: filters.listingType || "rent",
    });
    
    // Mark that we just searched to trigger highlighting
    setJustSearched(true);
    
    // Scroll to properties section
    setTimeout(() => {
      const propertiesSection = document.getElementById("properties-section");
      if (propertiesSection) {
        propertiesSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  // Highlight filtered properties after search
  useEffect(() => {
    if (justSearched && hasActiveFilters) {
      const idsToHighlight = new Set(filteredProperties.map((p) => p.id));
      setHighlightedPropertyIds(idsToHighlight);
      
      // Remove highlight after animation completes
      const timer = setTimeout(() => {
        setHighlightedPropertyIds(new Set());
        setJustSearched(false);
      }, 3000); // Highlight for 3 seconds
      
      return () => clearTimeout(timer);
    }
  }, [justSearched, hasActiveFilters, filteredProperties]);

  // Sort properties
  const sortedProperties = useMemo(() => {
    const props = [...filteredProperties];
    
    switch (sortBy) {
      case "price-low":
        return props.sort((a, b) => {
          const priceA = a.forRent ? a.price : a.price;
          const priceB = b.forRent ? b.price : b.price;
          return priceA - priceB;
        });
      case "price-high":
        return props.sort((a, b) => {
          const priceA = a.forRent ? a.price : a.price;
          const priceB = b.forRent ? b.price : b.price;
          return priceB - priceA;
        });
      case "newest":
        return props.sort((a, b) => b.id - a.id);
      case "featured":
      default:
        return props.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
    }
  }, [filteredProperties, sortBy]);

  const handleFilterClick = () => {
    console.log("Open filters");
  };

  const handleClearFilters = () => {
    clearFilters();
    setHighlightedPropertyIds(new Set());
    setJustSearched(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
        : 'bg-gradient-to-br from-gray-50 to-blue-50/20'
    }`}>
      <Header darkMode={darkMode} onToggleDarkMode={() => setDarkMode(!darkMode)} />
      <HeroSection onSearch={handleSearch} darkMode={darkMode} />

      {/* Featured Properties */}
      <section id="properties-section" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className={`text-3xl sm:text-4xl mb-3 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {hasActiveFilters ? "Search Results" : "Featured Properties"}
            </h2>
            <p className={`transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {hasActiveFilters
                ? `Found ${sortedProperties.length} ${sortedProperties.length === 1 ? 'property' : 'properties'} matching your search`
                : "Discover our handpicked selection of premium properties"}
            </p>
          </div>

          <FilterSection
            resultsCount={sortedProperties.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onFilterClick={handleFilterClick}
            darkMode={darkMode}
            activeFilterCount={activeFilterCount}
            onClearFilters={handleClearFilters}
          />

          {sortedProperties.length === 0 && hasActiveFilters ? (
            <div className={`text-center py-12 sm:py-16 rounded-3xl ${
              darkMode ? 'bg-slate-800/50 border border-slate-700' : 'bg-gray-50 border border-gray-200'
            }`}>
              <div className="max-w-md mx-auto px-6">
                <NotFoundIllustration darkMode={darkMode} />
                <h3 className={`text-xl sm:text-2xl font-semibold mb-2 mt-8 transition-colors duration-300 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  No properties found
                </h3>
                <p className={`text-sm sm:text-base mb-6 transition-colors duration-300 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  We couldn't find any properties matching your filters. Try adjusting your search criteria or clear filters to see all available properties.
                </p>
                <button
                  onClick={handleClearFilters}
                  className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-medium text-sm ${
                    darkMode
                      ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20'
                      : 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg'
                  }`}
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  darkMode={darkMode}
                  isHighlighted={highlightedPropertyIds.has(property.id)}
                />
              ))}
            </div>
          )}

          {/* Load More */}
          <div className="text-center mt-12">
            <button className={`px-8 py-3.5 border-2 rounded-xl transition-colors shadow-sm ${
              darkMode 
                ? 'bg-slate-800 border-slate-600 text-white hover:bg-slate-700' 
                : 'bg-white border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
            }`}>
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={`py-12 sm:py-16 transition-colors duration-500 ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-900 to-slate-800' 
          : 'bg-gradient-to-br from-gray-50 to-blue-50/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className={`rounded-2xl p-6 shadow-sm transition-colors duration-300 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <div className={`text-2xl sm:text-3xl mb-1 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>5.5M+</div>
              <div className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Properties</div>
            </div>
            <div className={`rounded-2xl p-6 shadow-sm transition-colors duration-300 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <div className={`text-2xl sm:text-3xl mb-1 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>10K+</div>
              <div className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Customers</div>
            </div>
            <div className={`rounded-2xl p-6 shadow-sm transition-colors duration-300 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <div className={`text-2xl sm:text-3xl mb-1 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>100K+</div>
              <div className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Awards</div>
            </div>
            <div className={`rounded-2xl p-6 shadow-sm transition-colors duration-300 ${
              darkMode ? 'bg-slate-800' : 'bg-white'
            }`}>
              <div className={`text-2xl sm:text-3xl mb-1 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>8-10%</div>
              <div className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Return</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={`py-16 sm:py-20 transition-colors duration-500 ${
        darkMode ? 'bg-slate-900' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className={`text-3xl sm:text-4xl mb-4 transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Why Choose praszo
            </h2>
            <p className={`max-w-2xl mx-auto transition-colors duration-300 ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Experience the best in real estate with our comprehensive services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`rounded-3xl p-8 text-center transition-colors duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-blue-900/30 to-slate-800' 
                : 'bg-gradient-to-br from-blue-50 to-white'
            }`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm transition-colors duration-300 ${
                darkMode ? 'bg-slate-800' : 'bg-white'
              }`}>
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className={`mb-3 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>Verified Properties</h3>
              <p className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                All properties are thoroughly verified and legally compliant
              </p>
            </div>

            <div className={`rounded-3xl p-8 text-center transition-colors duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-purple-900/30 to-slate-800' 
                : 'bg-gradient-to-br from-purple-50 to-white'
            }`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm transition-colors duration-300 ${
                darkMode ? 'bg-slate-800' : 'bg-white'
              }`}>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className={`mb-3 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>Expert Agents</h3>
              <p className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Work with certified professionals who understand the market
              </p>
            </div>

            <div className={`rounded-3xl p-8 text-center transition-colors duration-300 ${
              darkMode 
                ? 'bg-gradient-to-br from-orange-900/30 to-slate-800' 
                : 'bg-gradient-to-br from-orange-50 to-white'
            }`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm transition-colors duration-300 ${
                darkMode ? 'bg-slate-800' : 'bg-white'
              }`}>
                <Award className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className={`mb-3 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>Award Winning</h3>
              <p className={`text-sm transition-colors duration-300 ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Recognized excellence in real estate services since 2010
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-xl transition-colors duration-300 ${
            darkMode 
              ? 'bg-gradient-to-br from-blue-900 to-blue-800' 
              : 'bg-gradient-to-br from-gray-900 to-gray-800'
          }`}>
            <h2 className="text-3xl sm:text-4xl text-white mb-4">
              Ready to find your dream home?
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Get in touch with our expert agents today and discover the perfect property for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3.5 bg-white text-gray-900 rounded-xl hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                Contact Agent
              </button>
              <button className="px-8 py-3.5 bg-transparent border-2 border-white text-white rounded-xl hover:bg-white hover:text-gray-900 transition-colors">
                Browse Properties
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;
