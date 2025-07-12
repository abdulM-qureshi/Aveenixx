import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthProvider';

interface Country {
  code: string;
  name: string;
  flag: string;
}

interface Language {
  code: string;
  name: string;
  flag?: string;
  nativeName?: string;
}

interface Currency {
  code: string;
  name: string;
  symbol: string;
}

interface LocalizationContextType {
  selectedCountry: Country;
  selectedLanguage: Language;
  selectedCurrency: Currency;
  setSelectedCountry: (country: Country) => void;
  setSelectedLanguage: (language: Language) => void;
  setSelectedCurrency: (currency: Currency) => void;
  countries: Country[];
  languages: Language[];
  currencies: Currency[];
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

// Data arrays
const countries = [
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'IN', name: 'India', flag: '🇮🇳' }
];

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸', nativeName: 'Español' },
  { code: 'fr', name: 'French', flag: '🇫🇷', nativeName: 'Français' },
  { code: 'de', name: 'German', flag: '🇩🇪', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', flag: '🇯🇵', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', flag: '🇨🇳', nativeName: '中文' },
  { code: 'pt', name: 'Portuguese', flag: '🇵🇹', nativeName: 'Português' },
  { code: 'it', name: 'Italian', flag: '🇮🇹', nativeName: 'Italiano' }
];

const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' }
];

export const LocalizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoggedIn } = useAuth();
  
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(languages[0]);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currencies[0]);

  // Load user preferences when they login
  useEffect(() => {
    const loadUserPreferences = async () => {
      if (isLoggedIn && user) {
        // Check if user has saved preferences
        const savedPrefs = localStorage.getItem(`user_prefs_${user.id}`);
        
        if (savedPrefs) {
          try {
            const parsed = JSON.parse(savedPrefs);
            const country = countries.find(c => c.code === parsed.country) || countries[0];
            const language = languages.find(l => l.code === parsed.language) || languages[0];
            const currency = currencies.find(c => c.code === parsed.currency) || currencies[0];
            
            setSelectedCountry(country);
            setSelectedLanguage(language);
            setSelectedCurrency(currency);
          } catch (error) {
            // Error loading saved preferences
            autoDetectPreferences();
          }
        } else {
          // Auto-detect for new user
          autoDetectPreferences();
        }
      } else {
        // Guest user - use auto-detection
        autoDetectPreferences();
      }
    };

    const autoDetectPreferences = () => {
      // Detect browser language
      const browserLang = navigator.language.split('-')[0];
      const userLanguage = languages.find(l => l.code === browserLang) || languages[0];
      
      // Default to US country and USD currency for simplicity
      const defaultCountry = countries[0]; // US
      const defaultCurrency = currencies[0]; // USD
      
      setSelectedCountry(defaultCountry);
      setSelectedLanguage(userLanguage);
      setSelectedCurrency(defaultCurrency);
    };

    loadUserPreferences();
  }, [isLoggedIn, user]);

  // Save preferences when user makes changes
  useEffect(() => {
    if (isLoggedIn && user) {
      const prefs = {
        country: selectedCountry.code,
        language: selectedLanguage.code,
        currency: selectedCurrency.code
      };
      localStorage.setItem(`user_prefs_${user.id}`, JSON.stringify(prefs));
    }
  }, [selectedCountry, selectedLanguage, selectedCurrency, isLoggedIn, user]);

  const value = {
    selectedCountry,
    selectedLanguage,
    selectedCurrency,
    setSelectedCountry,
    setSelectedLanguage,
    setSelectedCurrency,
    countries,
    languages,
    currencies
  };

  return (
    <LocalizationContext.Provider value={value}>
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (context === undefined) {
    throw new Error('useLocalization must be used within a LocalizationProvider');
  }
  return context;
};