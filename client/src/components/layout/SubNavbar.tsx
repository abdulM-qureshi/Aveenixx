import { useTheme } from "../providers/ThemeProvider";

export default function SubNavbar() {
  const { theme, setTheme } = useTheme();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="bg-yellow-300 dark:bg-yellow-600 px-4 py-2">
      <div className="max-w-7xl mx-auto flex space-x-6 overflow-x-auto text-sm font-medium">
        <a href="#" className="flex items-center hover:text-orange-500 transition-colors whitespace-nowrap">
          <i className="fas fa-th-large mr-1"></i> Categories
        </a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Phones</a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Laptops</a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Gaming</a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Headphones</a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Cameras</a>
        <a href="#" className="hover:text-orange-500 transition-colors whitespace-nowrap">Tablets</a>
        <div className="ml-auto flex space-x-4">
          <button 
            onClick={toggleDarkMode}
            className="flex items-center hover:text-orange-500 transition-colors"
          >
            <i className="fas fa-moon mr-1"></i> Dark
          </button>
          <a href="#" className="flex items-center hover:text-orange-500 transition-colors">
            <i className="fas fa-magic mr-1"></i> Mixed Effects
          </a>
        </div>
      </div>
    </div>
  );
}
