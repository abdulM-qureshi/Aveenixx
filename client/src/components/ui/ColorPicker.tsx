import { useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
import { ChevronDown, Palette } from "lucide-react";

const colorOptions = [
  // Primary Colors
  { name: "Yellow", value: "yellow" as const, color: "hsl(45, 93%, 47%)", category: "primary" },
  { name: "Blue", value: "blue" as const, color: "hsl(207, 90%, 54%)", category: "primary" },
  { name: "Green", value: "green" as const, color: "hsl(142, 71%, 45%)", category: "primary" },
  { name: "Purple", value: "purple" as const, color: "hsl(262, 83%, 58%)", category: "primary" },
  { name: "Red", value: "red" as const, color: "hsl(0, 84%, 60%)", category: "primary" },
  { name: "Orange", value: "orange" as const, color: "hsl(21, 90%, 48%)", category: "primary" },
  
  // Extended Palette
  { name: "Teal", value: "teal" as const, color: "hsl(173, 58%, 39%)", category: "extended" },
  { name: "Indigo", value: "indigo" as const, color: "hsl(231, 48%, 48%)", category: "extended" },
  { name: "Pink", value: "pink" as const, color: "hsl(328, 85%, 70%)", category: "extended" },
  { name: "Lime", value: "lime" as const, color: "hsl(84, 81%, 44%)", category: "extended" },
  { name: "Cyan", value: "cyan" as const, color: "hsl(188, 78%, 41%)", category: "extended" },
  { name: "Amber", value: "amber" as const, color: "hsl(43, 96%, 56%)", category: "extended" },
  { name: "Emerald", value: "emerald" as const, color: "hsl(160, 84%, 39%)", category: "extended" },
  { name: "Violet", value: "violet" as const, color: "hsl(258, 90%, 66%)", category: "extended" },
  { name: "Rose", value: "rose" as const, color: "hsl(330, 81%, 60%)", category: "extended" },
  { name: "Sky", value: "sky" as const, color: "hsl(200, 98%, 39%)", category: "extended" },
  { name: "Fuchsia", value: "fuchsia" as const, color: "hsl(292, 84%, 61%)", category: "extended" },
  { name: "Slate", value: "slate" as const, color: "hsl(215, 16%, 47%)", category: "extended" },
];

export default function ColorPicker() {
  const { colorTheme, setColorTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const currentColor = colorOptions.find(option => option.value === colorTheme);
  const primaryColors = colorOptions.filter(option => option.category === "primary");
  const extendedColors = colorOptions.filter(option => option.category === "extended");

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-300 hover:scale-105 ${isOpen ? 'bg-black/20 dark:bg-white/20' : ''}`}
        title="Change color theme"
      >
        <div className="flex items-center space-x-1">
          <Palette className="w-4 h-4 text-black dark:text-white" />
          <div 
            className="w-3 h-3 rounded-sm border border-white dark:border-gray-300"
            style={{ backgroundColor: currentColor?.color }}
          />
        </div>
        <span className="text-sm font-medium hidden md:inline">Color</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-[300px]" style={{ zIndex: 99999 }}>
          {/* Header */}
          <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
            <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">Choose Theme Color</h3>
          </div>

          {/* Primary Colors */}
          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Popular</h4>
            <div className="grid grid-cols-6 gap-2">
              {primaryColors.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setColorTheme(option.value);
                    setIsOpen(false);
                  }}
                  className={`group flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                    colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                  }`}
                  title={`Switch to ${option.name} theme`}
                >
                  <div 
                    className="w-8 h-8 rounded-md border border-gray-300 dark:border-gray-600 shadow-sm group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                    style={{ backgroundColor: option.color }}
                  >
                    <Palette className="w-5 h-5 text-white drop-shadow-sm" />
                  </div>
                  <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{option.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Extended Palette */}
          <div>
            <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Extended Palette</h4>
            <div className="grid grid-cols-6 gap-2">
              {extendedColors.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setColorTheme(option.value);
                    setIsOpen(false);
                  }}
                  className={`group flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ${
                    colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-blue-500 dark:ring-blue-400' : ''
                  }`}
                  title={`Switch to ${option.name} theme`}
                >
                  <div 
                    className="w-6 h-6 rounded-md border border-gray-300 dark:border-gray-600 shadow-sm group-hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                    style={{ backgroundColor: option.color }}
                  >
                    <Palette className="w-3 h-3 text-white drop-shadow-sm" />
                  </div>
                  <span className="text-xs text-gray-700 dark:text-gray-300">{option.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {isOpen && (
        <div 
          className="fixed inset-0"
          style={{ zIndex: 99998 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}