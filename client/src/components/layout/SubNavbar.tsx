import { useTheme } from "../providers/ThemeProvider";
import { Grid3X3, Smartphone, Laptop, Gamepad2, Headphones, Camera, Tablet, Moon, Wand2 } from "lucide-react";

export default function SubNavbar() {
  const { theme, setTheme } = useTheme();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="bg-yellow-300 dark:bg-yellow-600 px-4 py-3">
      <div className="max-w-7xl mx-auto flex space-x-6 overflow-x-auto text-sm font-medium">
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Grid3X3 className="w-4 h-4 mr-1" /> Categories
        </a>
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
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Camera className="w-4 h-4 mr-1" /> Cameras
        </a>
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <Tablet className="w-4 h-4 mr-1" /> Tablets
        </a>
        <div className="ml-auto flex space-x-4">
          <button 
            onClick={toggleDarkMode}
            className="flex items-center hover:text-orange-500 transition-colors"
          >
            <Moon className="w-4 h-4 mr-1" /> Dark
          </button>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors">
            <Wand2 className="w-4 h-4 mr-1" /> Mixed Effects
          </a>
        </div>
      </div>
    </div>
  );
}
