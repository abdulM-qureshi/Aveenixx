import React, { useState } from 'react';
import { Palette, ChevronDown } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

export default function MobileMenuColorPicker() {
  const { colorTheme, setColorTheme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleSection = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="relative">
      <div className="py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
        <button 
          onClick={toggleSection}
          className="flex items-center justify-between w-full hover:text-white transition-all duration-300 px-2 py-1 transform hover:scale-105"
          title="Change color theme"
        >
          <div className="flex items-center">
            <Palette className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium hidden md:inline">Color</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
          </div>
        </button>
        
        {isExpanded && (
          <div className="absolute top-full mt-2 left-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-[300px] z-[99999]">
            {/* Header */}
            <div className="flex items-center space-x-2 mb-4">
              <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Choose Theme Color</h3>
            </div>

            {/* Popular Colors */}
            <div className="mb-4">
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Popular</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'yellow', name: 'Yellow', color: 'hsl(43, 96%, 56%)' },
                  { value: 'blue', name: 'Blue', color: 'hsl(217, 91%, 60%)' },
                  { value: 'green', name: 'Green', color: 'hsl(160, 84%, 39%)' },
                  { value: 'purple', name: 'Purple', color: 'hsl(262, 83%, 58%)' },
                  { value: 'red', name: 'Red', color: 'hsl(0, 84%, 60%)' },
                  { value: 'orange', name: 'Orange', color: 'hsl(21, 90%, 48%)' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setColorTheme(option.value as any);
                      setIsExpanded(false);
                    }}
                    className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                    }`}
                    title={`Switch to ${option.name} theme`}
                  >
                    <div 
                      className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                      style={{ backgroundColor: option.color }}
                    >
                      <Palette className="w-5 h-5 text-white drop-shadow-sm" />
                    </div>
                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Extended Colors */}
            <div>
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Extended Palette</h4>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'teal', name: 'Teal', color: 'hsl(173, 58%, 39%)' },
                  { value: 'indigo', name: 'Indigo', color: 'hsl(231, 48%, 48%)' },
                  { value: 'pink', name: 'Pink', color: 'hsl(328, 85%, 70%)' },
                  { value: 'lime', name: 'Lime', color: 'hsl(84, 81%, 44%)' },
                  { value: 'cyan', name: 'Cyan', color: 'hsl(188, 78%, 41%)' },
                  { value: 'amber', name: 'Amber', color: 'hsl(43, 96%, 56%)' },
                  { value: 'emerald', name: 'Emerald', color: 'hsl(160, 84%, 39%)' },
                  { value: 'violet', name: 'Violet', color: 'hsl(258, 90%, 66%)' },
                  { value: 'rose', name: 'Rose', color: 'hsl(330, 81%, 60%)' },
                  { value: 'sky', name: 'Sky', color: 'hsl(200, 98%, 39%)' },
                  { value: 'fuchsia', name: 'Fuchsia', color: 'hsl(292, 84%, 61%)' },
                  { value: 'slate', name: 'Slate', color: 'hsl(215, 16%, 47%)' }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setColorTheme(option.value as any);
                      setIsExpanded(false);
                    }}
                    className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                    }`}
                    title={`Switch to ${option.name} theme`}
                  >
                    <div 
                      className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                      style={{ backgroundColor: option.color }}
                    >
                      <Palette className="w-5 h-5 text-white drop-shadow-sm" />
                    </div>
                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {isExpanded && (
        <div 
          className="fixed inset-0 z-[99998]"
          onClick={() => setIsExpanded(false)}
        />
      )}
    </div>
  );
}