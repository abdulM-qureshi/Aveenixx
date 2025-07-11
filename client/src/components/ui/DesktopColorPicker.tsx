import { useState, useRef, useEffect } from 'react';
import { Palette, ChevronDown, ChevronUp } from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

const colorOptions = [
  // Popular Colors
  { value: 'yellow', name: 'Yellow', color: 'hsl(43, 96%, 56%)' },
  { value: 'blue', name: 'Blue', color: 'hsl(217, 91%, 60%)' },
  { value: 'green', name: 'Green', color: 'hsl(160, 84%, 39%)' },
  { value: 'purple', name: 'Purple', color: 'hsl(262, 83%, 58%)' },
  { value: 'red', name: 'Red', color: 'hsl(0, 84%, 60%)' },
  { value: 'orange', name: 'Orange', color: 'hsl(21, 90%, 48%)' },
  // Extended Colors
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
];

const popularColors = colorOptions.slice(0, 6);
const extendedColors = colorOptions.slice(6);

export default function DesktopColorPicker() {
  const [isOpen, setIsOpen] = useState(false);
  const { colorTheme, setColorTheme } = useTheme();
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getCurrentColor = () => {
    return colorOptions.find(c => c.value === colorTheme) || colorOptions[0];
  };

  const handleColorChange = (colorValue: string) => {
    setColorTheme(colorValue as any);
    setIsOpen(false);
  };

  const currentColor = getCurrentColor();

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
      >
        <Palette className="w-4 h-4" />
        <span className="hidden md:inline">Color Theme</span>
        <div 
          className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: currentColor.color }}
        />
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Palette className="w-5 h-5 mr-2 text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Color Theme</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">{currentColor.name}</span>
                <ChevronUp className="w-4 h-4 text-gray-400" />
              </div>
            </div>

            {/* Choose Theme Color */}
            <div className="mb-6">
              <div className="flex items-center mb-4">
                <Palette className="w-4 h-4 mr-2 text-gray-600 dark:text-gray-400" />
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Choose Theme Color</h3>
              </div>
            </div>

            {/* Popular Colors */}
            <div className="mb-6">
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wide">Popular</h4>
              <div className="grid grid-cols-3 gap-4">
                {popularColors.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleColorChange(option.value)}
                    className={`group flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                    }`}
                  >
                    <div 
                      className="w-10 h-10 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                      style={{ backgroundColor: option.color }}
                    >
                      <Palette className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
                      {option.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Extended Colors */}
            <div>
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-4 uppercase tracking-wide">Extended Palette</h4>
              <div className="grid grid-cols-3 gap-4">
                {extendedColors.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleColorChange(option.value)}
                    className={`group flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                      colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                    }`}
                  >
                    <div 
                      className="w-10 h-10 rounded-lg shadow-lg group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                      style={{ backgroundColor: option.color }}
                    >
                      <Palette className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">
                      {option.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}