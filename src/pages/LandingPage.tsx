import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Header } from '../components/Header';
import { HeroSection, SearchFilters } from '../components/HeroSection';
import { Footer } from '../components/Footer';
import { PropertiesList } from '../features/properties/PropertiesList';
import { FilterSection } from '../components/FilterSection';
import { Property } from '../data/types';
import { MOCK_PROPERTIES } from '../data/mockData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorState } from '../components/common/ErrorState';

export const LandingPage: React.FC = () => {
  const { toggleTheme } = useTheme();
  const { isAuthenticated, logout } = useAuth();
  const [sortBy, setSortBy] = useState('featured');
  
  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    location?: string;
    propertyType?: string;
    priceRange?: string;
    bedrooms?: string;
    listingType?: 'buy' | 'rent';
  }>({});

  // Loading and error states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Simulate loading properties on mount
  useEffect(() => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  }, []);

  // Handle search from hero section
  const handleSearch = (searchFilters: SearchFilters) => {
    setIsLoading(true);
    setError(null);
    
    // Simulate API call delay
    setTimeout(() => {
      setFilters({
        location: searchFilters.location,
        propertyType: searchFilters.propertyType,
        priceRange: searchFilters.priceRange,
        bedrooms: searchFilters.bedrooms || undefined,
        listingType: searchFilters.listingType || 'rent',
      });
      setSearchTerm(searchFilters.searchQuery || '');
      setIsLoading(false);
      
      // Scroll to properties section
      setTimeout(() => {
        const propertiesSection = document.getElementById('properties-section');
        if (propertiesSection) {
          propertiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }, 500);
  };

  // Check if there are active filters
  const hasActiveFilters = Boolean(
    searchTerm || 
    filters.location || 
    filters.propertyType || 
    filters.priceRange || 
    filters.bedrooms
  );

  // Count active filters
  const activeFilterCount = [
    searchTerm,
    filters.location,
    filters.propertyType,
    filters.priceRange,
    filters.bedrooms,
  ].filter(Boolean).length;

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setFilters({});
  };

  const handleRetry = () => {
    setError(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <Header
        onToggleDarkMode={toggleTheme}
        showLogout={isAuthenticated}
        onLogout={logout}
      />
      <HeroSection onSearch={handleSearch} />

      {/* Properties Section */}
      <section id="properties-section" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl sm:text-4xl mb-3 font-bold text-foreground">
              {hasActiveFilters ? 'Search Results' : 'Featured Properties'}
            </h2>
            <p className="text-muted-foreground">
              {hasActiveFilters
                ? 'Properties matching your search criteria'
                : 'Discover our handpicked selection of premium properties'}
            </p>
          </div>

          <FilterSection
            resultsCount={MOCK_PROPERTIES.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onFilterClick={() => {}}
            activeFilterCount={activeFilterCount}
            onClearFilters={handleClearFilters}
          />

          {error ? (
            <ErrorState
              title="Failed to Load Properties"
              message={error}
              onRetry={handleRetry}
            />
          ) : (
            <PropertiesList
              emptyMessage="No properties found"
              searchTerm={searchTerm}
              filters={filters}
              isLoading={isLoading}
            />
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};
