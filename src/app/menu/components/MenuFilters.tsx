'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface MenuFiltersProps {
  onFilterChange: (filters: FilterState) => void;
  className?: string;
}

interface FilterState {
  category: string;
  dietary: string[];
  searchQuery: string;
}

const MenuFilters = ({ onFilterChange, className = '' }: MenuFiltersProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      onFilterChange({
        category: activeCategory,
        dietary: selectedDietary,
        searchQuery: searchQuery
      });
    }
  }, [activeCategory, selectedDietary, searchQuery, isHydrated, onFilterChange]);

  const categories = [
    { id: 'all', label: 'Tutti', labelEn: 'All' },
    { id: 'antipasti', label: 'Antipasti', labelEn: 'Appetizers' },
    { id: 'primi', label: 'Primi Piatti', labelEn: 'First Courses' },
    { id: 'secondi', label: 'Secondi Piatti', labelEn: 'Main Courses' },
    { id: 'contorni', label: 'Contorni', labelEn: 'Side Dishes' },
    { id: 'dolci', label: 'Dolci', labelEn: 'Desserts' }
  ];

  const dietaryOptions = [
    { id: 'vegetarian', label: 'Vegetariano', icon: 'LeafIcon' },
    { id: 'vegan', label: 'Vegano', icon: 'SparklesIcon' },
    { id: 'gluten-free', label: 'Senza Glutine', icon: 'ShieldCheckIcon' }
  ];

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
  };

  const handleDietaryToggle = (dietaryId: string) => {
    setSelectedDietary(prev =>
      prev.includes(dietaryId)
        ? prev.filter(id => id !== dietaryId)
        : [...prev, dietaryId]
    );
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const clearFilters = () => {
    setActiveCategory('all');
    setSelectedDietary([]);
    setSearchQuery('');
  };

  if (!isHydrated) {
    return (
      <div className={`bg-card border-b border-border ${className}`}>
        <div className="container mx-auto px-4 py-6">
          <div className="h-12 bg-muted animate-pulse rounded-md" />
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border-b border-border sticky top-20 z-40 ${className}`}>
      <div className="container mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-2xl mx-auto">
            <Icon
              name="MagnifyingGlassIcon"
              size={20}
              variant="outline"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Cerca per ingrediente o piatto... / Search by ingredient or dish..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-12 pr-4 py-3 bg-background border border-border rounded-md font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`px-4 py-2 rounded-md font-headline text-sm transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground shadow-subtle'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span className="block">{category.label}</span>
              <span className="block text-xs opacity-75">{category.labelEn}</span>
            </button>
          ))}
        </div>

        {/* Dietary Filters Toggle */}
        <div className="flex justify-center">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name="AdjustmentsHorizontalIcon" size={20} variant="outline" />
            <span>Filtri Dietetici / Dietary Filters</span>
            <Icon
              name={showFilters ? 'ChevronUpIcon' : 'ChevronDownIcon'}
              size={16}
              variant="outline"
            />
          </button>
        </div>

        {/* Dietary Options */}
        {showFilters && (
          <div className="mt-4 flex flex-wrap gap-3 justify-center">
            {dietaryOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleDietaryToggle(option.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md font-body text-sm transition-all duration-300 ${
                  selectedDietary.includes(option.id)
                    ? 'bg-secondary text-secondary-foreground shadow-subtle'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                <Icon name={option.icon as any} size={18} variant="outline" />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Clear Filters */}
        {(activeCategory !== 'all' || selectedDietary.length > 0 || searchQuery) && (
          <div className="mt-4 text-center">
            <button
              onClick={clearFilters}
              className="text-sm font-body text-primary hover:text-primary/80 transition-colors"
            >
              Cancella tutti i filtri / Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuFilters;