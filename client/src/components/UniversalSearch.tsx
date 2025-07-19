import { useState, useEffect, useRef } from 'react';
import { Search, Clock, TrendingUp, Filter, X, ArrowRight, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { UniversalSearchService, SearchResult, searchCategories } from '@/lib/universalSearch';
import { useLocation } from 'wouter';

interface UniversalSearchProps {
  className?: string;
  placeholder?: string;
}

export default function UniversalSearch({ 
  className = "w-full max-w-md", 
  placeholder = "Search products, orders, pages..."
}: UniversalSearchProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [, navigate] = useLocation();
  
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchService = UniversalSearchService.getInstance();

  useEffect(() => {
    // Load recent searches on component mount
    searchService.loadRecentSearches();
  }, []);

  useEffect(() => {
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    // Keyboard shortcuts
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 'k') {
        event.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
      if (event.key === 'Escape') {
        setIsOpen(false);
        inputRef.current?.blur();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    // Perform search when query changes
    if (query.trim()) {
      setIsLoading(true);
      const searchResults = searchService.search(query, {
        types: activeFilters.length > 0 ? activeFilters : undefined,
        limit: 20
      });
      setResults(searchResults);
      setSuggestions(searchService.getSearchSuggestions(query));
      setIsLoading(false);
    } else {
      setResults([]);
      setSuggestions(searchService.getPopularSearches());
    }
  }, [query, activeFilters]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (!isOpen) setIsOpen(true);
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    if (!query.trim()) {
      setSuggestions(searchService.getRecentSearches());
    }
  };

  const handleResultClick = (result: SearchResult) => {
    navigate(result.url);
    setIsOpen(false);
    setQuery('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    inputRef.current?.focus();
  };

  const toggleFilter = (filterType: string) => {
    setActiveFilters(prev => 
      prev.includes(filterType) 
        ? prev.filter(f => f !== filterType)
        : [...prev, filterType]
    );
  };

  const clearFilters = () => {
    setActiveFilters([]);
  };

  const clearQuery = () => {
    setQuery('');
    setResults([]);
    inputRef.current?.focus();
  };

  const groupedResults = results.reduce((groups, result) => {
    const category = searchCategories.find(cat => 
      cat.id === result.type || 
      (result.type === 'faq' && cat.id === 'content') ||
      (result.type === 'vendor' && cat.id === 'vendors') ||
      (result.type === 'product' && cat.id === 'products') ||
      (result.type === 'order' && cat.id === 'orders') ||
      (result.type === 'page' && cat.id === 'pages')
    );
    
    const categoryName = category?.name || 'Other';
    if (!groups[categoryName]) {
      groups[categoryName] = [];
    }
    groups[categoryName].push(result);
    return groups;
  }, {} as Record<string, SearchResult[]>);

  return (
    <div className={`relative ${className}`} ref={searchRef}>
      {/* Enhanced Search Input with Glass Effect */}
      <div className="relative">
        {/* Glass Effect Container */}
        <div 
          className="relative rounded-full backdrop-blur-sm border-2 shadow-lg transition-all duration-300 hover:shadow-xl"
          style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 8%, rgba(255,255,255,0.9)) 0%, color-mix(in srgb, var(--primary-color) 12%, rgba(255,255,255,0.7)) 100%)',
            borderColor: 'color-mix(in srgb, var(--primary-color) 25%, #d1d5db)',
            boxShadow: isOpen ? '0 0 0 3px color-mix(in srgb, var(--primary-color) 15%, transparent)' : '0 10px 25px -5px rgba(0,0,0,0.1)'
          }}
        >
          {/* Animated Search Icon */}
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-200">
            <Search 
              className={`w-5 h-5 transition-colors duration-200 ${isOpen ? 'scale-110' : ''}`} 
              style={{ color: isOpen ? 'var(--primary-color)' : '#9CA3AF' }} 
            />
          </div>
          
          {/* Enhanced Input */}
          <Input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            className="pl-12 pr-12 h-12 text-base font-medium bg-transparent border-0 rounded-full focus:ring-0 focus:border-0 placeholder:text-gray-500 dark:placeholder:text-gray-400 text-gray-900 dark:text-white"
            style={{ 
              boxShadow: 'none',
              outline: 'none'
            }}
          />
          
          {/* Enhanced Clear Button */}
          {query && (
            <button
              onClick={clearQuery}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full transition-all duration-200 hover:scale-110"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                color: 'var(--primary-color)'
              }}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          
          {/* Keyboard Shortcut Indicator */}
          {!query && !isOpen && (
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
              <div className="px-2 py-1 text-xs font-medium rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                ⌘K
              </div>
            </div>
          )}
          
          {/* Loading Indicator */}
          {isLoading && (
            <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
              <div 
                className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"
                style={{ borderColor: 'var(--primary-color)', borderTopColor: 'transparent' }}
              ></div>
            </div>
          )}
        </div>
        
        {/* Decorative Elements */}
        <div 
          className="absolute -top-1 -left-1 w-3 h-3 rounded-full animate-pulse opacity-60"
          style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 20%, transparent)' }}
        ></div>
        <div 
          className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full animate-ping opacity-40 delay-500"
          style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 30%, transparent)' }}
        ></div>
      </div>

      {/* Enhanced Search Dropdown */}
      {isOpen && (
        <Card 
          className="absolute top-full left-0 right-0 mt-3 z-50 max-h-96 overflow-hidden shadow-2xl border backdrop-blur-sm rounded-2xl"
          style={{ 
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 5%, rgba(255,255,255,0.95)) 0%, color-mix(in srgb, var(--primary-color) 8%, rgba(255,255,255,0.9)) 100%)',
            borderColor: 'color-mix(in srgb, var(--primary-color) 30%, #d1d5db)',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15), 0 0 0 1px color-mix(in srgb, var(--primary-color) 10%, transparent)'
          }}>
          <CardContent className="p-0">
            {/* Filter Buttons */}
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters</span>
                </div>
                {activeFilters.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={clearFilters}
                    className="text-xs h-6 px-2"
                  >
                    Clear
                  </Button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {searchCategories.map((category) => {
                  const isActive = activeFilters.includes(category.id);
                  const IconComponent = category.icon;
                  return (
                    <Button
                      key={category.id}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleFilter(category.id)}
                      className={`h-7 text-xs ${isActive ? 'text-white' : category.color}`}
                      style={isActive ? { backgroundColor: 'var(--primary-color)' } : {}}
                    >
                      <IconComponent className="w-3 h-3 mr-1" />
                      {category.name}
                    </Button>
                  );
                })}
              </div>
            </div>

            <div className="max-h-80 overflow-y-auto">
              {/* Loading State */}
              {isLoading && (
                <div className="p-4 text-center">
                  <div className="animate-spin w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full mx-auto"></div>
                  <p className="text-sm text-gray-500 mt-2">Searching...</p>
                </div>
              )}

              {/* No Query - Show Suggestions */}
              {!query.trim() && !isLoading && (
                <div className="p-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                      {searchService.getRecentSearches().length > 0 ? 'Recent Searches' : 'Popular Searches'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Search Results */}
              {query.trim() && !isLoading && (
                <>
                  {results.length > 0 ? (
                    <div className="p-2">
                      {Object.entries(groupedResults).map(([categoryName, categoryResults]) => (
                        <div key={categoryName} className="mb-4">
                          <div className="px-2 py-1 mb-2">
                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                              {categoryName} ({categoryResults.length})
                            </h3>
                          </div>
                          <div className="space-y-1">
                            {categoryResults.map((result) => {
                              const IconComponent = result.icon;
                              return (
                                <button
                                  key={result.id}
                                  onClick={() => handleResultClick(result)}
                                  className="w-full text-left p-3 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                                >
                                  <div className="flex items-start space-x-3">
                                    <div className="flex-shrink-0">
                                      <IconComponent className="w-5 h-5 mt-0.5 text-gray-400 group-hover:text-blue-500" />
                                    </div>
                                    <div className="flex-grow min-w-0">
                                      <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                          {result.title}
                                        </h4>
                                        <ArrowRight className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                      </div>
                                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                                        {result.description}
                                      </p>
                                      
                                      {/* Metadata */}
                                      <div className="flex items-center space-x-3 mt-2">
                                        <Badge variant="secondary" className="text-xs">
                                          {result.category}
                                        </Badge>
                                        
                                        {result.metadata?.price && (
                                          <span className="text-xs font-medium text-green-600 dark:text-green-400">
                                            {result.metadata.price}
                                          </span>
                                        )}
                                        
                                        {result.metadata?.rating && (
                                          <div className="flex items-center space-x-1">
                                            <Star className="w-3 h-3 fill-current text-yellow-400" />
                                            <span className="text-xs text-gray-600 dark:text-gray-400">
                                              {result.metadata.rating}
                                            </span>
                                          </div>
                                        )}
                                        
                                        {result.metadata?.status && (
                                          <Badge 
                                            variant={result.metadata.status === 'Delivered' ? 'default' : 'secondary'}
                                            className="text-xs"
                                          >
                                            {result.metadata.status}
                                          </Badge>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-4 text-center">
                      <p className="text-sm text-gray-500">No results found for "{query}"</p>
                      <div className="mt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setQuery('')}
                          className="text-xs"
                        >
                          Clear search
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* Quick Actions */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-3 bg-gray-50 dark:bg-gray-800">
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-3 h-3" />
                    <span>Press Ctrl+K to focus search</span>
                  </div>
                  <span>{results.length} results</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}