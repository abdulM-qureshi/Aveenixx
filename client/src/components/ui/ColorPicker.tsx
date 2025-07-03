import { useState } from "react";
import { useTheme } from "../providers/ThemeProvider";
import { ChevronDown } from "lucide-react";

const colorOptions = [
  { name: "Yellow", value: "yellow" as const, color: "hsl(45, 93%, 47%)" },
  { name: "Blue", value: "blue" as const, color: "hsl(207, 90%, 54%)" },
  { name: "Green", value: "green" as const, color: "hsl(142, 71%, 45%)" },
  { name: "Purple", value: "purple" as const, color: "hsl(262, 83%, 58%)" },
  { name: "Red", value: "red" as const, color: "hsl(0, 84%, 60%)" },
  { name: "Orange", value: "orange" as const, color: "hsl(21, 90%, 48%)" },
];

export default function ColorPicker() {
  const { colorTheme, setColorTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const currentColor = colorOptions.find(option => option.value === colorTheme);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-black/10 dark:hover:bg-white/10 transition-all duration-300 hover:scale-105"
        title="Change color theme"
      >
        <div 
          className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
          style={{ backgroundColor: currentColor?.color }}
        />
        <span className="text-sm font-medium hidden md:inline">Color</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-2 z-50 min-w-[200px]">
          <div className="grid grid-cols-3 gap-2">
            {colorOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setColorTheme(option.value);
                  setIsOpen(false);
                }}
                className={`flex flex-col items-center space-y-1 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                  colorTheme === option.value ? 'bg-gray-100 dark:bg-gray-700 ring-2 ring-gray-300 dark:ring-gray-600' : ''
                }`}
                title={`Switch to ${option.name} theme`}
              >
                <div 
                  className="w-6 h-6 rounded-full border-2 border-gray-300 dark:border-gray-600 shadow-sm"
                  style={{ backgroundColor: option.color }}
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">{option.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}