import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { 
  Search, X, Mic, MicOff, QrCode, Sparkles, 
  Package, Zap, Filter
} from 'lucide-react';
import { useSearchContext } from '@/contexts/SearchContext';
import { useUniversalSearch } from '@/hooks/useUniversalSearch';
import { searchService } from '@/lib/universalSearch';
import { iconMapping } from '@/utils/iconMapping';

interface UniversalSearchProps {
  placeholder?: string;
  onClose?: () => void;
  variant?: 'default' | 'compact';
}

const UniversalSearch: React.FC<UniversalSearchProps> = ({ 
  placeholder = "Search products, categories, or anything...",
  onClose,
  variant = 'default'
}) => {
  const [, navigate] = useLocation();
  const { searchQuery, setSearchQuery } = useSearchContext();
  const { results, suggestions, isLoading } = useUniversalSearch();
  
  // Local state
  const [query, setQuery] = useState(searchQuery || '');
  const [isOpen, setIsOpen] = useState(false);
  const [localResults, setLocalResults] = useState<any[]>([]);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, right: 0 });
  const [isVoiceRecording, setIsVoiceRecording] = useState(false);
  
  // Refs
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Simplified search effect - limited results for clean UX
  useEffect(() => {
    const searchTimeout = setTimeout(() => {
      if (query.trim()) {
        const searchResults = searchService.searchAdvanced(query, {}, { limit: 4, realTime: true });
        setLocalResults(searchResults.results);
      } else {
        setLocalResults([]);
      }
    }, 200);
    
    return () => clearTimeout(searchTimeout);
  }, [query]);

  // Auto-close functionality
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  // Auto-close after inactivity
  useEffect(() => {
    if (isOpen && !isLoading) {
      const autoCloseTimer = setTimeout(() => {
        setIsOpen(false);
      }, 5000);
      
      return () => clearTimeout(autoCloseTimer);
    }
  }, [isOpen, isLoading, query]);

  // Update dropdown position
  const updateDropdownPosition = () => {
    if (searchRef.current) {
      const rect = searchRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 8,
        left: rect.left,
        right: rect.right
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    setSearchQuery(newQuery);
    if (!isOpen) setIsOpen(true);
  };

  const handleInputFocus = () => {
    updateDropdownPosition();
    setIsOpen(true);
  };

  const handleResultClick = (result: any) => {
    if (result.url) {
      navigate(result.url);
    }
    setIsOpen(false);
    setQuery('');
  };

  const clearQuery = () => {
    setQuery('');
    setSearchQuery('');
    setLocalResults([]);
    inputRef.current?.focus();
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Handle image search here
      console.log('Image search:', file);
    }
  };

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (isOpen) {
        updateDropdownPosition();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={searchRef}>
      {/* Main Search Input */}
      <div className="relative">
        <div 
          className="relative flex items-center w-full bg-white dark:bg-gray-900 border-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl focus-within:shadow-xl"
          style={{
            borderColor: isOpen ? 'var(--primary-color)' : 'color-mix(in srgb, var(--primary-color) 30%, transparent)',
            boxShadow: isOpen 
              ? '0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px color-mix(in srgb, var(--primary-color) 20%, transparent)'
              : undefined
          }}
        >
          {/* Search Icon */}
          <div className="pl-4 pr-2">
            <Search className="w-5 h-5 text-gray-400" />
          </div>

          {/* Input Field */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
            placeholder={placeholder}
            className="flex-1 py-3 px-2 bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
          />

          {/* Action Buttons */}
          <div className="flex items-center space-x-1 pr-2">
            {/* Voice Search */}
            <button
              onClick={() => setIsVoiceRecording(!isVoiceRecording)}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors duration-200"
              title="Voice search"
            >
              {isVoiceRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Barcode Scanner */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 transition-colors duration-200"
              title="Scan barcode"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Clear Button */}
            {query && (
              <button
                onClick={clearQuery}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <X className="w-4 h-4 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200" />
              </button>
            )}
          </div>
          
          {/* Yellow Search Circle */}
          <div 
            className="absolute -right-0.5 top-1/2 -translate-y-1/2 flex items-center justify-center w-10 h-10 transition-all duration-200 hover:scale-95"
            style={{ 
              backgroundColor: 'var(--primary-color)',
              borderRadius: '50%'
            }}
          >
            <button 
              className="flex items-center justify-center w-full h-full transition-all duration-200"
              onClick={() => inputRef.current?.focus()}
            >
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Simplified Search Dropdown */}
      {isOpen && (
        <div 
          className="fixed z-[999999] max-h-96 shadow-xl border rounded-xl bg-white dark:bg-gray-900 overflow-hidden"
          style={{ 
            top: `${dropdownPosition.top}px`,
            left: `${dropdownPosition.left}px`,
            width: `${dropdownPosition.right - dropdownPosition.left}px`,
            borderColor: 'color-mix(in srgb, var(--primary-color) 20%, color-mix(in srgb, currentColor 20%, transparent))',
            boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1), 0 0 0 1px color-mix(in srgb, var(--primary-color) 8%, transparent)'
          }}>
          <div className="max-h-96 overflow-y-auto">
            {/* Loading State */}
            {isLoading && (
              <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                <Zap className="w-4 h-4 mx-auto mb-2 animate-pulse" style={{ color: 'var(--primary-color)' }} />
                Searching...
              </div>
            )}

            {/* Simple Product Results - Max 4 items */}
            {!isLoading && (results || localResults || []).length > 0 && (
              <div className="p-3">
                <div className="space-y-2">
                  {(results || localResults || []).slice(0, 4).map((result, index) => {
                    const IconComponent = iconMapping[result.icon] || Package;
                    return (
                      <button
                        key={result.id}
                        onClick={() => handleResultClick(result)}
                        className="w-full p-3 text-left rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 border border-transparent hover:border-gray-200 dark:hover:border-gray-700"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                            <IconComponent className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                              {result.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                              {result.description}
                            </p>
                            {result.price && (
                              <p className="text-sm font-semibold mt-1" style={{ color: 'var(--primary-color)' }}>
                                ${result.price}
                              </p>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* View All Results Button */}
                {(results || localResults || []).length > 4 && (
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => {
                        navigate('/categories');
                        setIsOpen(false);
                      }}
                      className="w-full p-2 text-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                    >
                      View all {(results || localResults || []).length} results →
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Smart Suggestions - Limited to 2 */}
            {!isLoading && suggestions.length > 0 && (
              <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Suggestions</span>
                </div>
                <div className="space-y-1">
                  {suggestions.slice(0, 2).map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setQuery(suggestion);
                        setSearchQuery(suggestion);
                      }}
                      className="w-full p-2 text-left text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 rounded transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {!isLoading && query.trim() && (results || localResults || []).length === 0 && suggestions.length === 0 && (
              <div className="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                No results found for "{query}"
              </div>
            )}
          </div>
        </div>
      )}

      {/* Hidden file input for barcode scanner */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  );
};

export { UniversalSearch };