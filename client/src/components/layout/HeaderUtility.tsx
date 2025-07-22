import { useState, useEffect, useRef } from "react";
import { User, ChevronDown, Moon, Sun, Palette, Phone, Bell } from "lucide-react";
import { useAuth } from '../providers/AuthProvider';
import { useLocalization } from '../providers/LocalizationProvider';
import { useTheme } from '../providers/ThemeProvider';
import WeatherWidget from '../ui/WeatherWidget';
import { useLocation, Link } from 'wouter';
import LoginModal from '../auth/LoginModal';
import DesktopColorPicker from '../ui/DesktopColorPicker';
import { useQuery } from '@tanstack/react-query';



export default function HeaderUtility() {
  const { user, isLoggedIn } = useAuth();
  const { selectedCountry, selectedLanguage, selectedCurrency, setSelectedCountry, setSelectedLanguage, setSelectedCurrency, countries, languages, currencies } = useLocalization();
  const { theme, setTheme } = useTheme();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [, setLocation] = useLocation();

  // Fetch notifications from API
  const { data: notifications = [], isLoading: notificationsLoading } = useQuery({
    queryKey: ['/api/notifications'],
    queryFn: () => fetch('/api/notifications?limit=5&unreadOnly=false').then(res => res.json()),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Fetch unread count
  const { data: countData, isLoading: countLoading } = useQuery({
    queryKey: ['/api/notifications/count'],
    queryFn: () => fetch('/api/notifications/count').then(res => res.json()),
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  const unreadCount = countData?.count || 0;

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

  const selectCountry = async (country: any) => {
    await setSelectedCountry(country);
    setOpenDropdown(null);
  };

  const selectLanguage = async (language: any) => {
    await setSelectedLanguage(language);
    setOpenDropdown(null);
  };

  const selectCurrency = async (currency: any) => {
    await setSelectedCurrency(currency);
    setOpenDropdown(null);
  };

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-800 text-xs py-3 border-b border-gray-200 dark:border-gray-700 hidden md:block">
      <div className="mx-auto flex justify-between items-center max-w-[1500px] px-4">
        <div className="flex space-x-3 text-gray-600 dark:text-gray-300">
          <div ref={dropdownRef} className="flex items-center space-x-2 relative">
            {/* Country Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('country')}
                className="flex items-center space-x-1 hover-color-text transition-colors text-xs"
              >
                <span className="text-xs">{selectedCountry.flag}</span>
                <span className="text-xs font-medium">{selectedCountry.code}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'country' && (
                <div className="absolute top-[30px] left-0 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[999999] min-w-48">
                  {countries.map((country) => (
                    <button
                      key={country.code}
                      onClick={() => selectCountry(country)}
                      className="w-full flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left text-xs"
                    >
                      <span className="text-xs">{country.flag}</span>
                      <span className="text-xs">{country.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <span className="text-gray-400 mx-1">|</span>
            
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('language')}
                className="flex items-center space-x-1 hover-color-text transition-colors text-xs"
              >
                <span className="text-xs font-medium">{selectedLanguage.name}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'language' && (
                <div className="absolute top-[30px] -left-2 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[999999] min-w-48">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => selectLanguage(language)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left text-xs"
                    >
                      <span className="text-xs">{language.name}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">{language.nativeName}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <span className="text-gray-400 mx-1">|</span>
            
            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('currency')}
                className="flex items-center space-x-1 hover-color-text transition-colors text-xs"
              >
                <span className="text-xs font-medium">{selectedCurrency.symbol}</span>
                <span className="text-xs font-medium">{selectedCurrency.code}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {openDropdown === 'currency' && (
                <div className="absolute top-[30px] -left-4 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-lg z-[999999] min-w-48">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => selectCurrency(currency)}
                      className="w-full flex items-center justify-between px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-left text-xs"
                    >
                      <span className="text-xs">{currency.name}</span>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">{currency.symbol} {currency.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="hidden md:flex items-center">
          <WeatherWidget />
        </div>
        <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 text-xs font-normal">
          <button 
            onClick={() => isLoggedIn ? setLocation('/account') : setIsLoginOpen(true)}
            className="flex items-center hover-color-text transition-colors px-2 py-1"
            title={isLoggedIn ? 'Access Account Dashboard' : 'Login to Account'}
          >
            <User className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline text-xs">My Account</span>
          </button>
          
          <span className="text-gray-400 hidden sm:inline text-xs mx-1">|</span>
          <button 
            onClick={() => setLocation('/contact')}
            className="flex items-center hover-color-text transition-colors px-2 py-1"
            title="Contact Customer Support"
          >
            <Phone className="w-3 h-3 mr-1" />
            <span className="hidden sm:inline text-xs">Contact</span>
          </button>
          
          <span className="text-gray-400 hidden sm:inline text-xs mx-1">|</span>
          <div className="relative">
            <button 
              onClick={() => toggleDropdown('notifications')}
              className="flex items-center hover-color-text transition-colors px-2 py-1 relative"
              title="Platform Notifications"
            >
              <Bell className="w-3 h-3 mr-1" />
              <span className="hidden sm:inline text-xs">Notifications</span>
              {!countLoading && unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>
            {openDropdown === 'notifications' && (
              <div className="fixed top-[50px] right-[170px] bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-lg shadow-xl z-[99999] w-80 max-w-80">
                <div className="p-4 border-b border-gray-200 dark:border-gray-600">
                  <h3 className="font-semibold text-sm text-gray-900 dark:text-white">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {notificationsLoading ? (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                      Loading notifications...
                    </div>
                  ) : notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((notification: any, index: number) => (
                      <div 
                        key={notification.id} 
                        className={`p-3 hover:bg-gray-50 dark:hover:bg-gray-600 cursor-pointer ${
                          index < notifications.length - 1 ? 'border-b border-gray-100 dark:border-gray-700' : ''
                        }`}
                        onClick={() => {
                          if (notification.actionUrl) {
                            setOpenDropdown(null);
                            setLocation(notification.actionUrl);
                          }
                        }}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                            notification.priority === 'urgent' ? 'bg-red-500' :
                            notification.priority === 'high' ? 'bg-orange-500' :
                            notification.priority === 'medium' ? 'bg-blue-500' :
                            'bg-green-500'
                          } ${!notification.isRead ? 'animate-pulse' : ''}`}></div>
                          <div className="flex-1">
                            <p className={`text-sm ${notification.isRead ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white font-medium'}`}>
                              {notification.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400">
                              {new Date(notification.createdAt).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <div className="p-4 border-t-2 border-blue-200 dark:border-blue-700 bg-blue-50 dark:bg-blue-900/20">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      console.log('View all notifications clicked - navigating to /notifications');
                      setOpenDropdown(null);
                      window.location.href = '/notifications';
                    }}
                    className="block w-full text-center text-base font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 py-3 hover:underline cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-800/30 rounded-lg bg-white dark:bg-gray-800 border border-blue-300 dark:border-blue-600"
                  >
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>
          
          <span className="text-gray-400 hidden sm:inline text-xs mx-1">|</span>
          <DesktopColorPicker />
          <button 
            onClick={toggleDarkMode}
            className="flex items-center hover-color-text transition-colors px-2 py-1"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3 h-3 mr-1" />
                <span className="hidden sm:inline text-xs">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3 h-3 mr-1" />
                <span className="hidden sm:inline text-xs">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}
