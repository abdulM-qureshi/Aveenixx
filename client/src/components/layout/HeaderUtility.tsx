import { useState, useEffect, useRef } from "react";
import { Store, MapPin, Package, ShoppingBag, User, ChevronDown } from "lucide-react";

const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', flag: '🇰🇷' },
];

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'ko', name: 'Korean', nativeName: '한국어' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
];

const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
];

export default function HeaderUtility() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const [selectedCurrency, setSelectedCurrency] = useState(currencies[0]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  const selectCountry = (country: typeof countries[0]) => {
    setSelectedCountry(country);
    setOpenDropdown(null);
  };

  const selectLanguage = (language: typeof languages[0]) => {
    setSelectedLanguage(language);
    setOpenDropdown(null);
  };

  const selectCurrency = (currency: typeof currencies[0]) => {
    setSelectedCurrency(currency);
    setOpenDropdown(null);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-xs py-3 px-4 border-b dark:border-gray-700 hidden md:block">
      <div className="mx-auto flex justify-between items-center" style={{ maxWidth: '1500px' }}>
        <div className="flex space-x-4 text-gray-600 dark:text-gray-300">
          <div ref={dropdownRef} className="flex items-center space-x-2 relative">
            {/* Country Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('country')}
                className="flex items-center space-x-1 hover-color-text transition-colors"
              >
                <span className="text-sm">{selectedCountry.flag}</span>
                <span>{selectedCountry.code}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'country' && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[100] min-w-48">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => selectCountry(country)}
                      className="w-full flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
                    >
                      <span className="text-sm">{country.flag}</span>
                      <span>{country.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <span>|</span>
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('language')}
                className="flex items-center space-x-1 hover-color-text transition-colors"
              >
                <span>{selectedLanguage.name}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'language' && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[100] min-w-48">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => selectLanguage(language)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
                    >
                      <span>{language.name}</span>
                      <span className="text-gray-500 dark:text-gray-400">{language.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <span>|</span>
            
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('currency')}
                className="flex items-center space-x-1 hover-color-text transition-colors"
              >
                <span>{selectedCurrency.symbol}</span>
                <span>{selectedCurrency.code}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'currency' && (
                <div className="absolute top-full left-0 mt-1 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[100] min-w-48">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => selectCurrency(currency)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left"
                    >
                      <span>{currency.name}</span>
                      <span className="text-gray-500 dark:text-gray-400">{currency.symbol} {currency.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center text-gray-600 dark:text-gray-300">
          Tuesday, July 1, 2025 | 22°C Sydney
        </div>
        <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 text-xs font-medium mr-8">
          <a href="#" className="flex items-center hover-color-text transition-colors px-1 md:px-2">
            <Store className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline">Sellers</span>
          </a>
          <span className="text-gray-400 hidden sm:inline">|</span>
          <a href="#" className="flex items-center hover-color-text transition-colors px-1 md:px-2 hidden sm:flex">
            <MapPin className="w-3 h-3 mr-1" />
            Store Locator
          </a>
          <span className="text-gray-400 hidden sm:inline">|</span>
          <a href="#" className="flex items-center hover-color-text transition-colors px-1 md:px-2">
            <Package className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline">Track Order</span>
          </a>
          <span className="text-gray-400 hidden sm:inline">|</span>
          <a href="#" className="flex items-center hover-color-text transition-colors px-1 md:px-2 hidden sm:flex">
            <ShoppingBag className="w-3 h-3 mr-1" />
            Shop
          </a>
          <span className="text-gray-400 hidden sm:inline">|</span>
          <a href="#" className="flex items-center hover-color-text transition-colors px-1 md:px-2">
            <User className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline">My Account</span>
          </a>
        </div>
      </div>
    </div>
  );
}
