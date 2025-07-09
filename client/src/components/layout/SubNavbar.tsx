import { useTheme } from "../providers/ThemeProvider";
import { Smartphone, Laptop, Gamepad2, Headphones, Camera, Tablet, Watch, Home, ShirtIcon as Shirt, Gift, Moon, Sun } from "lucide-react";
import ColorPicker from "../ui/ColorPicker";

export default function SubNavbar() {
  const { theme, setTheme } = useTheme();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="px-2 md:px-4 py-3" style={{ backgroundColor: 'var(--primary-color)' }}>
      <div className="mx-auto flex space-x-2 md:space-x-5 text-sm font-medium overflow-visible text-black pl-4" style={{ maxWidth: '1500px' }}>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5 bg-transparent">
          <Smartphone className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Phones</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5 bg-transparent">
          <Laptop className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Laptops</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5 bg-transparent">
          <Gamepad2 className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Gaming</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5 bg-transparent">
          <Watch className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Watches</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Headphones className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Headphones</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Camera className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Cameras</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Tablet className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Tablets</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Watch className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Watches</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Home className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Home & Garden</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Shirt className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Fashion</span>
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1.5">
          <Gift className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Gifts</span>
        </a>
        <div className="ml-auto flex space-x-3 md:space-x-4 flex-shrink-0">
          <div className="hidden md:block">
            <ColorPicker />
          </div>
          <button 
            onClick={toggleDarkMode}
            className="hidden md:flex items-center hover:text-white transition-colors px-2 py-1.5"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 mr-1.5" /> 
                <span className="text-sm">Dark</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
