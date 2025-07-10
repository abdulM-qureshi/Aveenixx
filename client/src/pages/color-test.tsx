import React, { useState } from 'react';
import { Palette } from 'lucide-react';

const colorOptions = [
  { name: 'Yellow', value: 'yellow', color: '#FACC15', category: 'primary' },
  { name: 'Orange', value: 'orange', color: '#EA580C', category: 'primary' },
  { name: 'Red', value: 'red', color: '#DC2626', category: 'primary' },
  { name: 'Pink', value: 'pink', color: '#EC4899', category: 'primary' },
  { name: 'Purple', value: 'purple', color: '#7C3AED', category: 'primary' },
  { name: 'Blue', value: 'blue', color: '#2563EB', category: 'primary' },
  { name: 'Green', value: 'green', color: '#059669', category: 'extended' },
  { name: 'Teal', value: 'teal', color: '#0D9488', category: 'extended' },
  { name: 'Cyan', value: 'cyan', color: '#0891B2', category: 'extended' },
  { name: 'Indigo', value: 'indigo', color: '#4F46E5', category: 'extended' },
  { name: 'Violet', value: 'violet', color: '#7C2D12', category: 'extended' },
  { name: 'Slate', value: 'slate', color: '#475569', category: 'extended' },
];

export default function ColorTest() {
  const [selectedColor, setSelectedColor] = useState('yellow');
  
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Color Palette Test Page</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Method 1: Direct Inline Styles</h2>
          <div className="grid grid-cols-6 gap-4">
            {colorOptions.map((option) => (
              <div key={option.value} className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer"
                  style={{ backgroundColor: option.color }}
                  onClick={() => setSelectedColor(option.value)}
                />
                <span className="text-xs text-gray-600">{option.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Method 2: CSS Classes with Variables</h2>
          <div className="grid grid-cols-6 gap-4">
            {colorOptions.map((option) => (
              <div key={option.value} className="text-center">
                <div 
                  className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer color-swatch-test"
                  style={{ '--color': option.color } as React.CSSProperties}
                  onClick={() => setSelectedColor(option.value)}
                />
                <span className="text-xs text-gray-600">{option.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Method 3: Tailwind Color Classes</h2>
          <div className="grid grid-cols-6 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-yellow-400" />
              <span className="text-xs text-gray-600">Yellow</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-orange-600" />
              <span className="text-xs text-gray-600">Orange</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-red-600" />
              <span className="text-xs text-gray-600">Red</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-pink-500" />
              <span className="text-xs text-gray-600">Pink</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-purple-600" />
              <span className="text-xs text-gray-600">Purple</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-lg border-2 border-gray-300 mx-auto mb-2 cursor-pointer bg-blue-600" />
              <span className="text-xs text-gray-600">Blue</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Method 4: Exact ColorPicker Recreation</h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 w-[300px]">
            <div className="flex items-center space-x-2 mb-3 pb-2 border-b border-gray-200 dark:border-gray-600">
              <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Choose Theme Color</h3>
            </div>

            <div className="mb-4">
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Popular</h4>
              <div className="grid grid-cols-6 gap-3">
                {colorOptions.filter(c => c.category === 'primary').map((option) => (
                  <button
                    key={option.value}
                    className="group flex flex-col items-center space-y-1.5 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                  >
                    <div 
                      className="w-8 h-8 rounded-md border border-gray-300 dark:border-gray-600 shadow-sm group-hover:scale-110 color-swatch"
                      style={{ backgroundColor: option.color }}
                    />
                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium text-center leading-tight truncate max-w-full">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2 uppercase tracking-wide">Extended</h4>
              <div className="grid grid-cols-6 gap-3">
                {colorOptions.filter(c => c.category === 'extended').map((option) => (
                  <button
                    key={option.value}
                    className="group flex flex-col items-center space-y-1.5 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                  >
                    <div 
                      className="w-8 h-8 rounded-md border border-gray-300 dark:border-gray-600 shadow-sm group-hover:scale-110 color-swatch"
                      style={{ backgroundColor: option.color }}
                    />
                    <span className="text-xs text-gray-700 dark:text-gray-300 font-medium text-center leading-tight truncate max-w-full">{option.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Current Selection: {selectedColor}</h2>
          <div className="text-sm text-gray-600">
            <p>This test page helps identify which method works for displaying colors.</p>
            <p>Selected color: <span className="font-semibold">{selectedColor}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}