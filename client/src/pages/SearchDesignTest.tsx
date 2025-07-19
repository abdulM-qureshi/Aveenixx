import { useState } from 'react';
import { Search, X, Filter, Mic, Camera, Zap, Star, TrendingUp } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import MainEcommerceLayout from '@/components/layout/MainEcommerceLayout';
import UniversalSearch from '@/components/UniversalSearch';

export default function SearchDesignTest() {
  const [query1, setQuery1] = useState('');
  const [query2, setQuery2] = useState('');
  const [query3, setQuery3] = useState('');
  const [query4, setQuery4] = useState('');

  return (
    <MainEcommerceLayout subtitle="Test" showSearch={false} showEcommerceActions={false} showProductCategories={false}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        {/* Hero Section */}
        <div className="relative bg-gray-50 dark:bg-gray-800 overflow-hidden">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, color-mix(in srgb, var(--primary-color) 15%, transparent) 0%, color-mix(in srgb, var(--primary-color) 8%, transparent) 50%, color-mix(in srgb, var(--primary-color) 12%, transparent) 100%)'
          }}></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 rounded-full backdrop-blur-sm border" style={{
                  backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, white)',
                  borderColor: 'color-mix(in srgb, var(--primary-color) 20%, #d1d5db)'
                }}>
                  <Search className="w-8 h-8" style={{ color: 'var(--primary-color)' }} />
                </div>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-3">
                Search Design Showcase
              </h1>
              <p className="text-base md:text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Explore different search bar designs and choose your favorite style for the platform.
              </p>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-24 h-24 rounded-full -translate-x-12 -translate-y-12 animate-pulse" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full translate-x-16 translate-y-16 animate-pulse delay-1000" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 5%, transparent)' }}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full animate-bounce delay-500" style={{ backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          
          {/* Current Enhanced Search */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                <span>Current Enhanced Search (Premium Glass Effect)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-center">
                <UniversalSearch 
                  placeholder="Search products, orders, pages..."
                  className="w-full max-w-2xl"
                />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Features: Glass effect, backdrop-blur, animated elements, keyboard shortcuts (⌘K)
              </p>
            </CardContent>
          </Card>

          {/* Design Option 1: Yellow-Orange Gradient (Like the image) */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                <span>Yellow-Orange Gradient Design (Like Your Image)</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-center">
                <div className="relative w-full">
                  <div 
                    className="relative rounded-full shadow-lg transition-all duration-300 hover:shadow-xl overflow-hidden w-full"
                    style={{
                      background: `linear-gradient(90deg, 
                        color-mix(in srgb, var(--primary-color) 60%, #FFF3CD) 0%, 
                        var(--primary-color) 50%, 
                        color-mix(in srgb, var(--primary-color) 80%, #D97706) 100%)`,
                      boxShadow: `0 6px 20px -5px color-mix(in srgb, var(--primary-color) 40%, rgba(0,0,0,0.2))`
                    }}
                  >
                    <div className="flex items-center bg-white dark:bg-gray-800 rounded-full m-1.5 min-h-[48px]">
                      <div className="pl-6 pr-3">
                        <Search className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                      </div>
                      <Input
                        type="text"
                        placeholder="Search for Products"
                        value={query1}
                        onChange={(e) => setQuery1(e.target.value)}
                        className="flex-1 h-12 text-base font-medium bg-transparent border-0 focus:ring-0 focus:border-0 placeholder:text-gray-500 dark:placeholder:text-gray-400 px-0"
                      />
                      <div className="flex items-center pr-3 space-x-2">
                        {query1 && (
                          <button
                            onClick={() => setQuery1('')}
                            className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
                          >
                            <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          </button>
                        )}
                        <button 
                          className="flex items-center justify-center w-10 h-10 rounded-full shadow-md"
                          style={{ backgroundColor: 'var(--primary-color)' }}
                        >
                          <Search className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Features: Full-width theme-adaptive gradient, enhanced spacing, larger search button, better proportions
              </p>
            </CardContent>
          </Card>

          {/* Design Option 2: Elevated Card Style */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                <span>Elevated Card Style</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-center">
                <div className="w-full max-w-2xl">
                  <Card 
                    className="shadow-2xl border-0 rounded-2xl overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, white 0%, color-mix(in srgb, var(--primary-color) 5%, white) 100%)',
                      boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1), 0 0 0 1px color-mix(in srgb, var(--primary-color) 10%, transparent)'
                    }}
                  >
                    <CardContent className="p-0">
                      <div className="relative">
                        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6" style={{ color: 'var(--primary-color)' }} />
                        <Input
                          type="text"
                          placeholder="Professional card search..."
                          value={query2}
                          onChange={(e) => setQuery2(e.target.value)}
                          className="pl-14 pr-20 h-16 text-lg font-medium bg-transparent border-0 focus:ring-0 focus:border-0"
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                          <Button size="sm" variant="outline" className="h-8">
                            <Mic className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8">
                            <Camera className="w-4 h-4" />
                          </Button>
                          {query2 && (
                            <button onClick={() => setQuery2('')}>
                              <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                            </button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Features: Card elevation, large input, action buttons, professional appearance
              </p>
            </CardContent>
          </Card>

          {/* Design Option 3: Minimal Modern */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Filter className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                <span>Minimal Modern Design</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-center">
                <div className="relative w-full max-w-2xl">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Clean minimal search..."
                      value={query3}
                      onChange={(e) => setQuery3(e.target.value)}
                      className="pl-12 pr-12 h-12 text-base bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-lg focus:border-[var(--primary-color)] transition-colors"
                    />
                    {query3 && (
                      <button
                        onClick={() => setQuery3('')}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Features: Clean design, minimal styling, focus states, simple and effective
              </p>
            </CardContent>
          </Card>

          {/* Design Option 4: Neon Glow Effect */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5" style={{ color: 'var(--primary-color)' }} />
                <span>Neon Glow Effect</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex justify-center">
                <div className="relative w-full max-w-2xl">
                  <div 
                    className="relative rounded-full border-2 transition-all duration-300"
                    style={{
                      backgroundColor: 'rgba(0,0,0,0.05)',
                      borderColor: 'var(--primary-color)',
                      boxShadow: query4 
                        ? `0 0 20px color-mix(in srgb, var(--primary-color) 30%, transparent), 0 0 40px color-mix(in srgb, var(--primary-color) 15%, transparent)` 
                        : `0 0 10px color-mix(in srgb, var(--primary-color) 20%, transparent)`
                    }}
                  >
                    <Search 
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5" 
                      style={{ 
                        color: 'var(--primary-color)',
                        filter: 'drop-shadow(0 0 5px currentColor)'
                      }} 
                    />
                    <Input
                      type="text"
                      placeholder="Neon-powered search..."
                      value={query4}
                      onChange={(e) => setQuery4(e.target.value)}
                      className="pl-12 pr-12 h-12 text-base font-medium bg-transparent border-0 rounded-full focus:ring-0 focus:border-0"
                      style={{
                        textShadow: query4 ? `0 0 10px color-mix(in srgb, var(--primary-color) 50%, transparent)` : 'none'
                      }}
                    />
                    {query4 && (
                      <button
                        onClick={() => setQuery4('')}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full"
                        style={{ 
                          backgroundColor: 'color-mix(in srgb, var(--primary-color) 10%, transparent)',
                          boxShadow: `0 0 10px color-mix(in srgb, var(--primary-color) 20%, transparent)`
                        }}
                      >
                        <X className="w-4 h-4" style={{ color: 'var(--primary-color)' }} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 text-center">
                Features: Neon glow effects, dynamic lighting, futuristic appearance, interactive glow
              </p>
            </CardContent>
          </Card>

          {/* Comparison Summary */}
          <Card className="shadow-lg border-2" style={{ borderColor: 'color-mix(in srgb, var(--primary-color) 30%, #d1d5db)' }}>
            <CardHeader>
              <CardTitle className="text-center">
                Which Design Do You Prefer?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Current Enhanced (Recommended)</h4>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Professional glass effect</li>
                    <li>• Backdrop-blur styling</li>
                    <li>• Theme-adaptive colors</li>
                    <li>• Keyboard shortcuts</li>
                    <li>• Consistent with banner designs</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Alternative Options</h4>
                  <ul className="space-y-1 text-gray-600 dark:text-gray-400">
                    <li>• Gradient borders for vibrant look</li>
                    <li>• Card style for professional feel</li>
                    <li>• Minimal for clean simplicity</li>
                    <li>• Neon glow for modern edge</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainEcommerceLayout>
  );
}