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
      <div className="mx-auto flex space-x-1 md:space-x-4 text-sm font-medium overflow-visible text-black" style={{ maxWidth: '1500px' }}>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1 bg-transparent">
          <Smartphone className="w-4 h-4 mr-1" /> Phones
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1 bg-transparent">
          <Laptop className="w-4 h-4 mr-1" /> Laptops
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1 bg-transparent">
          <Gamepad2 className="w-4 h-4 mr-1" /> Gaming
        </a>
        <a href="#" className="flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1 bg-transparent">
          <Watch className="w-4 h-4 mr-1" /> Watches
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Headphones className="w-4 h-4 mr-1" /> Headphones
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Camera className="w-4 h-4 mr-1" /> Cameras
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Tablet className="w-4 h-4 mr-1" /> Tablets
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Watch className="w-4 h-4 mr-1" /> Watches
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Home className="w-4 h-4 mr-1" /> Home & Garden
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Shirt className="w-4 h-4 mr-1" /> Fashion
        </a>
        <a href="#" className="hidden md:flex items-center hover:text-white transition-colors whitespace-nowrap px-2 py-1">
          <Gift className="w-4 h-4 mr-1" /> Gifts
        </a>
        <div className="ml-auto flex space-x-2 md:space-x-4 flex-shrink-0">
          <div className="hidden md:block">
            <ColorPicker />
          </div>
          <button 
            onClick={toggleDarkMode}
            className="hidden md:flex items-center hover:text-white transition-colors px-2 py-1"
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
