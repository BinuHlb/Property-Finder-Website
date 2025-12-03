import { SlidersHorizontal, LayoutGrid, List, X } from "lucide-react";

interface FilterSectionProps {
  resultsCount: number;
  sortBy: string;
  onSortChange: (value: string) => void;
  onFilterClick: () => void;
  darkMode?: boolean;
  activeFilterCount?: number;
  onClearFilters?: () => void;
}

export function FilterSection({
  resultsCount,
  sortBy,
  onSortChange,
  onFilterClick,
  darkMode = false,
  activeFilterCount = 0,
  onClearFilters,
}: FilterSectionProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div className="flex items-center gap-3">
        <h3 className={`transition-colors duration-300 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>{resultsCount} Results</h3>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onFilterClick}
          className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl transition-colors relative ${
            darkMode 
              ? 'bg-slate-800 border-slate-600 text-gray-300 hover:border-slate-500' 
              : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
          } ${
            activeFilterCount > 0 
              ? darkMode
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-blue-500 bg-blue-50'
              : ''
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="text-sm">Filters</span>
          {activeFilterCount > 0 && (
            <span className={`absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold ${
              darkMode ? 'bg-blue-500 text-white' : 'bg-blue-500 text-white'
            }`}>
              {activeFilterCount}
            </span>
          )}
        </button>
        
        {activeFilterCount > 0 && onClearFilters && (
          <button
            onClick={onClearFilters}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all text-sm font-medium ${
              darkMode 
                ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-700 border border-slate-600 hover:border-slate-500' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200 hover:border-gray-300'
            }`}
          >
            <X className="w-4 h-4" />
            <span>Clear</span>
          </button>
        )}

        <div className={`hidden sm:flex items-center gap-2 border rounded-xl p-1 transition-colors ${
          darkMode 
            ? 'bg-slate-800 border-slate-600' 
            : 'bg-white border-gray-200'
        }`}>
          <button className={`p-2 rounded-lg transition-colors ${
            darkMode ? 'bg-blue-600 text-white' : 'bg-gray-900 text-white'
          }`}>
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button className={`p-2 rounded-lg transition-colors ${
            darkMode 
              ? 'text-gray-400 hover:text-white' 
              : 'text-gray-500 hover:text-gray-900'
          }`}>
            <List className="w-4 h-4" />
          </button>
        </div>

        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className={`px-4 py-2.5 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
            darkMode 
              ? 'bg-slate-800 border-slate-600 text-gray-300' 
              : 'bg-white border-gray-200 text-gray-700'
          }`}
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}
