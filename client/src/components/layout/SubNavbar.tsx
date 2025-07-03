import { useTheme } from "../providers/ThemeProvider";
import { Smartphone, Laptop, Gamepad2, Headphones, Camera, Tablet, Watch, Home, ShirtIcon as Shirt, Gift, Moon, Sun, Palette } from "lucide-react";

export default function SubNavbar() {
  const { theme, setTheme } = useTheme();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="bg-yellow-300 dark:bg-yellow-600 px-2 md:px-4 py-3">
      <div className="mx-auto flex space-x-2 md:space-x-4 text-sm font-medium overflow-hidden" style={{ maxWidth: '1500px' }}>
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Smartphone className="w-4 h-4 mr-1" /> Phones
        </a>
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Laptop className="w-4 h-4 mr-1" /> Laptops
        </a>
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Gamepad2 className="w-4 h-4 mr-1" /> Gaming
        </a>
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Headphones className="w-4 h-4 mr-1" /> Headphones
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Camera className="w-4 h-4 mr-1" /> Cameras
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Tablet className="w-4 h-4 mr-1" /> Tablets
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Watch className="w-4 h-4 mr-1" /> Watches
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Home className="w-4 h-4 mr-1" /> Home & Garden
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Shirt className="w-4 h-4 mr-1" /> Fashion
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Gift className="w-4 h-4 mr-1" /> Gifts
        </a>
        <div className="ml-auto flex space-x-2 md:space-x-4 flex-shrink-0">
          <button 
            className="hidden md:flex items-center hover:text-orange-500 transition-all duration-300 hover:scale-105 px-2 py-1 rounded-md hover:bg-yellow-200 dark:hover:bg-yellow-700"
            title="Color themes and customization"
          >
            <Palette className="w-4 h-4 mr-1" /> Color
          </button>
          <button 
            onClick={toggleDarkMode}
            className="flex items-center hover:text-orange-500 transition-all duration-300 hover:scale-105 px-2 py-1 rounded-md hover:bg-yellow-200 dark:hover:bg-yellow-700"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 mr-1" /> Light
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 mr-1" /> Dark
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
