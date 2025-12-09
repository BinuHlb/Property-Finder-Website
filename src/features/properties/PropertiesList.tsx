import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PropertyCard } from '../../components/PropertyCard';
import { Property } from '../../data/types';
import { cn } from '../../components/ui/utils';
import { NotFoundIllustration } from '../../components/NotFoundIllustration';
import { MOCK_PROPERTIES } from '../../data/mockData';
import { PropertyCardSkeleton } from '../../components/common/SkeletonLoader';

interface SearchFilters {
  searchTerm?: string;
  location?: string;
  propertyType?: string;
  priceRange?: string;
  bedrooms?: string;
  listingType?: 'buy' | 'rent';
}

interface PropertiesListProps {
  properties?: Property[]; // Optional - if not provided, uses MOCK_PROPERTIES
  darkMode: boolean;
  isLoading?: boolean;
  onPropertyClick?: (property: Property) => void;
  emptyMessage?: string;
  // Search and filter props
  searchTerm?: string;
  filters?: SearchFilters;
}

export const PropertiesList: React.FC<PropertiesListProps> = ({
  properties: propsFromParent,
  darkMode,
  isLoading = false,
  onPropertyClick,
  emptyMessage = 'No properties found',
  searchTerm = '',
  filters,
}) => {
  const navigate = useNavigate();
  
  // Use provided properties or default to MOCK_PROPERTIES
  const allProperties = propsFromParent || MOCK_PROPERTIES;
  
  // State to hold currently displayed properties
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>(allProperties);

  const handlePropertyClick = (property: Property) => {
    if (onPropertyClick) {
      onPropertyClick(property);
    } else {
      // Default: navigate to property detail page
      navigate(`/property/${property.id}`);
    }
  };

  // Filter properties based on search term and filters
  useEffect(() => {
    let filtered = [...allProperties];

    // Filter by search term (searches in title, description, and location)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter((property) => {
        const titleMatch = property.title.toLowerCase().includes(searchLower);
        const descMatch = property.description.toLowerCase().includes(searchLower);
        const cityMatch = property.address.city.toLowerCase().includes(searchLower);
        const stateMatch = property.address.state.toLowerCase().includes(searchLower);
        return titleMatch || descMatch || cityMatch || stateMatch;
      });
    }

    // Filter by location
    if (filters?.location) {
      const locationLower = filters.location.toLowerCase();
      filtered = filtered.filter((property) => {
        const cityMatch = property.address.city.toLowerCase().includes(locationLower);
        const stateMatch = property.address.state.toLowerCase().includes(locationLower);
        const streetMatch = property.address.street.toLowerCase().includes(locationLower);
        return cityMatch || stateMatch || streetMatch;
      });
    }

    // Filter by property type
    if (filters?.propertyType) {
      filtered = filtered.filter((property) => property.type === filters.propertyType);
    }

    // Filter by listing type (buy/rent)
    if (filters?.listingType) {
      filtered = filtered.filter((property) => property.listingType === filters.listingType);
    }

    // Filter by bedrooms
    if (filters?.bedrooms) {
      const bedrooms = parseInt(filters.bedrooms);
      if (!isNaN(bedrooms)) {
        if (filters.bedrooms === '5+') {
          filtered = filtered.filter((property) => property.bedrooms >= 5);
        } else {
          filtered = filtered.filter((property) => property.bedrooms === bedrooms);
        }
      }
    }

    // Filter by price range
    if (filters?.priceRange) {
      filtered = filtered.filter((property) => {
        const price = property.listingType === 'rent' 
          ? (property.rentPrice || 0)
          : (property.purchasePrice || 0);

        if (filters.priceRange?.includes('+')) {
          // Handle ranges like "5000+" or "1M+"
          const minPrice = parseInt(filters.priceRange.replace(/[^0-9]/g, ''));
          if (filters.priceRange.includes('K')) {
            return price >= minPrice * 1000;
          } else if (filters.priceRange.includes('M')) {
            return price >= minPrice * 1000000;
          }
          return price >= minPrice;
        } else if (filters.priceRange?.includes('-')) {
          // Handle ranges like "0-1000" or "200K-400K"
          const [min, max] = filters.priceRange.split('-').map((s) => {
            const num = parseInt(s.replace(/[^0-9]/g, ''));
            if (s.includes('K')) return num * 1000;
            if (s.includes('M')) return num * 1000000;
            return num;
          });
          return price >= min && price <= max;
        }
        return true;
      });
    }

    setDisplayedProperties(filtered);
  }, [allProperties, searchTerm, filters]);

  // Reset to all properties when filters are cleared
  useEffect(() => {
    if (!searchTerm && (!filters || Object.keys(filters).length === 0)) {
      setDisplayedProperties(allProperties);
    }
  }, [searchTerm, filters, allProperties]);
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {[...Array(6)].map((_, i) => (
          <PropertyCardSkeleton key={i} darkMode={darkMode} />
        ))}
      </div>
    );
  }

  if (displayedProperties.length === 0) {
    return (
      <div
        className={cn(
          'text-center py-12 sm:py-16 rounded-3xl',
          darkMode
            ? 'bg-slate-800/50 border border-slate-700'
            : 'bg-gray-50 border border-gray-200'
        )}
      >
        <div className="max-w-md mx-auto px-6">
          <NotFoundIllustration darkMode={darkMode} />
          <h3
            className={cn(
              'text-xl sm:text-2xl font-semibold mb-2 mt-8 transition-colors duration-300',
              darkMode ? 'text-white' : 'text-gray-900'
            )}
          >
            {emptyMessage}
          </h3>
          <p
            className={cn(
              'text-sm sm:text-base transition-colors duration-300',
              darkMode ? 'text-gray-400' : 'text-gray-600'
            )}
          >
            Try adjusting your search criteria or filters
          </p>
        </div>
      </div>
    );
  }

  // Convert Property type to the format expected by PropertyCard
  const convertPropertyForCard = (property: Property) => {
    return {
      id: parseInt(property.id.replace('prop-', '')) || 0,
      title: property.title,
      location: `${property.address.city}, ${property.address.state}`,
      price: property.listingType === 'rent' 
        ? (property.rentPrice || 0)
        : (property.purchasePrice || 0),
      type: property.type,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.size,
      image: property.featuredImageUrl || property.imageUrls[0] || '',
      featured: property.isFeatured || false,
      forRent: property.listingType === 'rent',
    };
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {displayedProperties.map((property) => {
        const cardProperty = convertPropertyForCard(property);
        return (
          <div
            key={property.id}
            onClick={() => handlePropertyClick(property)}
            className="cursor-pointer"
          >
            <PropertyCard
              property={cardProperty}
              darkMode={darkMode}
              isHighlighted={false}
            />
          </div>
        );
      })}
    </div>
  );
};

