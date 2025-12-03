import { useState, useMemo, useCallback } from "react";
import { Property } from "../components/PropertyCard";
import { SearchFilters } from "../components/HeroSection";

export interface FilterState extends SearchFilters {
  listingType: "buy" | "rent";
  bedrooms: string;
}

export interface UsePropertyFiltersOptions {
  properties: Property[];
}

export interface UsePropertyFiltersReturn {
  filteredProperties: Property[];
  filterState: FilterState;
  activeFilterCount: number;
  applyFilters: (filters: Partial<FilterState>) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
}

const DEFAULT_FILTER_STATE: FilterState = {
  location: "",
  propertyType: "",
  priceRange: "",
  searchQuery: "",
  listingType: "rent",
  bedrooms: "",
};

/**
 * Custom hook for managing property filters with dynamic filtering logic
 * Maintainable and scalable - easily add new filter criteria
 */
export function usePropertyFilters({
  properties,
}: UsePropertyFiltersOptions): UsePropertyFiltersReturn {
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTER_STATE);

  /**
   * Filter matching function - easily extensible for new criteria
   */
  const matchesFilter = useCallback(
    (property: Property, filters: FilterState): boolean => {
      // Location filter (case-insensitive partial match)
      if (
        filters.location &&
        !property.location.toLowerCase().includes(filters.location.toLowerCase())
      ) {
        return false;
      }

      // Property type filter
      if (filters.propertyType && property.type !== filters.propertyType) {
        return false;
      }

      // Bedrooms filter
      if (filters.bedrooms) {
        const bedFilter = filters.bedrooms;
        if (bedFilter === "5+") {
          if (property.bedrooms < 5) return false;
        } else {
          const bedCount = parseInt(bedFilter);
          if (property.bedrooms !== bedCount) return false;
        }
      }

      // Listing type filter (rent vs buy)
      if (filters.listingType === "rent" && !property.forRent) {
        return false;
      }
      if (filters.listingType === "buy" && property.forRent) {
        return false;
      }

      // Price range filter
      if (filters.priceRange) {
        const priceRange = filters.priceRange;
        const monthlyRent = property.forRent ? property.price : property.price / 12;

        if (priceRange === "0-1000") {
          if (monthlyRent > 1000) return false;
        } else if (priceRange === "1000-2000") {
          if (monthlyRent < 1000 || monthlyRent > 2000) return false;
        } else if (priceRange === "2000-3000") {
          if (monthlyRent < 2000 || monthlyRent > 3000) return false;
        } else if (priceRange === "3000-5000") {
          if (monthlyRent < 3000 || monthlyRent > 5000) return false;
        } else if (priceRange === "5000+") {
          if (monthlyRent < 5000) return false;
        }
      }

      // Search query filter (searches in title and location)
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = property.title.toLowerCase().includes(query);
        const matchesLocation = property.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation) {
          return false;
        }
      }

      return true;
    },
    []
  );

  /**
   * Check if filters are active
   */
  const hasActiveFilters = useCallback((filters: FilterState): boolean => {
    return !!(
      filters.location ||
      filters.propertyType ||
      filters.priceRange ||
      filters.bedrooms ||
      filters.searchQuery
    );
  }, []);

  /**
   * Memoized filtered properties - only recalculates when properties or filters change
   */
  const filteredProperties = useMemo(() => {
    // If no active filters, return all properties
    if (!hasActiveFilters(filterState)) {
      return properties;
    }

    return properties.filter((property) => matchesFilter(property, filterState));
  }, [properties, filterState, matchesFilter, hasActiveFilters]);

  /**
   * Count active filters
   */
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filterState.location) count++;
    if (filterState.propertyType) count++;
    if (filterState.priceRange) count++;
    if (filterState.bedrooms) count++;
    if (filterState.searchQuery) count++;
    // listingType is always set, so we don't count it as an active filter
    return count;
  }, [filterState]);

  /**
   * Apply filters (merge with existing)
   */
  const applyFilters = useCallback((newFilters: Partial<FilterState>) => {
    setFilterState((prev) => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  /**
   * Clear all filters
   */
  const clearFilters = useCallback(() => {
    setFilterState(DEFAULT_FILTER_STATE);
  }, []);

  return {
    filteredProperties,
    filterState,
    activeFilterCount,
    applyFilters,
    clearFilters,
    hasActiveFilters: hasActiveFilters(filterState),
  };
}

