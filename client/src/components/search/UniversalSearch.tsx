import { useState, useRef, useEffect } from 'react';
import { Search, Mic, Camera, X } from 'lucide-react';
import { useLocation } from 'wouter';
import { useUniversalSearch } from '@/hooks/useUniversalSearch';

interface UniversalSearchProps {
  placeholder?: string;
  onResultSelect?: (result: any) => void;
  className?: string;
}

export default function UniversalSearch({ 
  placeholder = "Search products, notifications, pages...", 
  onResultSelect,
  className = ""
}: UniversalSearchProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isVoiceSearchActive, setIsVoiceSearchActive] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, setLocation] = useLocation();

  const { 
    query, 
    setQuery, 
    searchResults, 
    getResultsByType, 
    getResultCounts, 
    isSearching 
  } = useUniversalSearch();

  const counts = getResultCounts();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isSearching) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < searchResults.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : searchResults.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && searchResults[selectedIndex]) {
          handleResultClick(searchResults[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsSearchFocused(false);
        inputRef.current?.blur();
        break;
    }
  };

  const handleResultClick = (result: any) => {
    if (result.url) {
      setLocation(result.url);
    }
    if (result.action) {
      result.action();
    }
    if (onResultSelect) {
      onResultSelect(result);
    }
    setIsSearchFocused(false);
    setQuery('');
  };

  const clearSearch = () => {
    setQuery('');
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'product': return '🛍️';
      case 'notification': return '🔔';
      case 'page': return '📄';
      case 'help': return '❓';
      default: return '🔍';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'product': return 'Products';
      case 'notification': return 'Notifications';
      case 'page': return 'Pages';
      case 'help': return 'Help';
      default: return 'Results';
    }
  };

  const renderResultsByType = (type: string) => {
    const results = getResultsByType(type);
    if (results.length === 0) return null;

    return (
      <div key={type} className="border-b border-gray-200 dark:border-gray-700 last:border-b-0">
        <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
          {getTypeIcon(type)} {getTypeLabel(type)} ({results.length})
        </div>
        {results.map((result, index) => {
          const globalIndex = searchResults.findIndex(r => r.id === result.id);
          return (
            <button
              key={result.id}
              onClick={() => handleResultClick(result)}
              className={`w-full px-3 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                globalIndex === selectedIndex ? 'bg-blue-100 dark:bg-blue-900' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{result.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {result.title}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {result.description}
                  </div>
                </div>
                {result.category && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {result.category}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      <div className="flex rounded-full p-1 w-full" style={{ backgroundColor: 'var(--primary-color)' }}>
        <div className="flex-1 relative bg-white dark:bg-gray-700 rounded-full">
          <input
            ref={inputRef}
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsSearchFocused(true)}
            className="w-full px-4 py-2 pl-10 pr-20 rounded-full text-sm text-gray-900 dark:text-white placeholder-gray-400 bg-transparent focus:outline-none"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          
          {/* Action buttons */}
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-1">
            {query && (
              <button
                onClick={clearSearch}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                <X className="w-3 h-3 text-gray-400" />
              </button>
            )}
            <button
              onClick={() => setIsVoiceSearchActive(!isVoiceSearchActive)}
              className={`p-1 rounded-full transition-colors ${
                isVoiceSearchActive 
                  ? 'bg-red-500 text-white' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-400'
              }`}
            >
              <Mic className="w-3 h-3" />
            </button>
            <button
              onClick={() => alert('Camera search would open for barcode/image scanning')}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-400 transition-colors"
            >
              <Camera className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Search Results Dropdown */}
      {isSearchFocused && isSearching && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-[100] max-h-80 overflow-y-auto">
          {searchResults.length > 0 ? (
            <div>
              <div className="px-3 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 text-xs font-medium text-gray-500 dark:text-gray-400">
                Found {counts.total} results
                {counts.products > 0 && ` • ${counts.products} Products`}
                {counts.notifications > 0 && ` • ${counts.notifications} Notifications`}
                {counts.pages > 0 && ` • ${counts.pages} Pages`}
                {counts.help > 0 && ` • ${counts.help} Help`}
              </div>
              {['product', 'notification', 'page', 'help'].map(type => renderResultsByType(type))}
            </div>
          ) : (
            <div className="px-3 py-4 text-center text-gray-500 dark:text-gray-400">
              <Search className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No results found for "{query}"</p>
              <p className="text-xs mt-1">Try searching for products, notifications, or pages</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}