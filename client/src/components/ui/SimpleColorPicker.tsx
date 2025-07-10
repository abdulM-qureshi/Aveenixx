import React, { useState } from 'react';
import { Palette, ChevronDown } from 'lucide-react';
import { useTheme } from '../providers/ThemeProvider';

const colors = [
  { name: 'Yellow', value: 'yellow', hex: '#FACC15' },
  { name: 'Blue', value: 'blue', hex: '#3B82F6' },
  { name: 'Green', value: 'green', hex: '#10B981' },
  { name: 'Purple', value: 'purple', hex: '#8B5CF6' },
  { name: 'Red', value: 'red', hex: '#EF4444' },
  { name: 'Orange', value: 'orange', hex: '#F97316' },
  { name: 'Teal', value: 'teal', hex: '#14B8A6' },
  { name: 'Indigo', value: 'indigo', hex: '#6366F1' },
  { name: 'Pink', value: 'pink', hex: '#EC4899' },
  { name: 'Lime', value: 'lime', hex: '#84CC16' },
  { name: 'Cyan', value: 'cyan', hex: '#06B6D4' },
  { name: 'Amber', value: 'amber', hex: '#F59E0B' },
  { name: 'Emerald', value: 'emerald', hex: '#10B981' },
  { name: 'Violet', value: 'violet', hex: '#8B5CF6' },
  { name: 'Rose', value: 'rose', hex: '#F43F5E' },
  { name: 'Sky', value: 'sky', hex: '#0EA5E9' },
  { name: 'Fuchsia', value: 'fuchsia', hex: '#D946EF' },
  { name: 'Slate', value: 'slate', hex: '#64748B' }
];

export default function SimpleColorPicker() {
  const { colorTheme, setColorTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const primaryColors = colors.slice(0, 6);
  const extendedColors = colors.slice(6);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center hover:text-white transition-all duration-300 px-2 py-1 transform hover:scale-105"
        title="Change color theme"
      >
        <Palette className="w-4 h-4 mr-1" />
        <span className="text-sm font-medium hidden md:inline">Color</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-[300px] z-[99999]">
          <div className="flex items-center space-x-2 mb-4">
            <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">Choose Theme Color</h3>
          </div>

          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Popular</h4>
            <div className="grid grid-cols-3 gap-3">
              {primaryColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => {
                    setColorTheme(color.value as any);
                    setIsOpen(false);
                  }}
                  className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    colorTheme === color.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div 
                    className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: color.hex, backgroundImage: 'none' }}
                  >
                    <Palette className="w-4 h-4 text-white opacity-80" />
                  </div>
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{color.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-3 uppercase tracking-wide">Extended Palette</h4>
            <div className="grid grid-cols-3 gap-3">
              {extendedColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => {
                    setColorTheme(color.value as any);
                    setIsOpen(false);
                  }}
                  className={`group flex flex-col items-center space-y-2 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    colorTheme === color.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div 
                    className="w-10 h-10 rounded-xl border-2 border-gray-300 dark:border-gray-600 shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: color.hex, backgroundImage: 'none' }}
                  >
                    <Palette className="w-4 h-4 text-white opacity-80" />
                  </div>
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{color.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 z-[99998]"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}