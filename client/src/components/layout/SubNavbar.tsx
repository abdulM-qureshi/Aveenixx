import { Smartphone, Laptop, Gamepad2, Headphones, Camera, Tablet, Watch, Home, ShirtIcon as Shirt, Gift, ShoppingBag } from "lucide-react";

interface SubNavbarProps {
  showProductCategories?: boolean;
  customContent?: React.ReactNode;
}

export default function SubNavbar({ showProductCategories = true, customContent }: SubNavbarProps) {

  return (
    <div className="hidden md:block px-2 md:px-4 py-3" style={{ backgroundColor: 'var(--primary-color)' }}>
      <div className="mx-auto flex space-x-2 md:space-x-5 text-sm font-medium overflow-visible text-black pl-8 max-w-full md:max-w-1500 min-h-[2rem]">
        {customContent ? (
          customContent
        ) : showProductCategories && (
          <>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Smartphone className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Phones</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Laptop className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Laptops</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Gamepad2 className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Gaming</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Watch className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Watches</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Headphones className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Headphones</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Camera className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Cameras</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Tablet className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Tablets</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Home className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Home & Garden</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Shirt className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Fashion</span>
        </a>
        <a href="/shop" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <ShoppingBag className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Shop</span>
        </a>
        <a href="#" className="flex items-center hover:text-white transition-all duration-300 whitespace-nowrap px-2 py-1.5 transform hover:scale-105">
          <Gift className="w-4 h-4 mr-1.5" /> 
          <span className="text-sm">Gifts</span>
        </a>
        <div className="ml-auto">
          <a href="/categories" className="bg-white bg-opacity-20 hover:bg-opacity-30 text-black font-medium px-3 py-1.5 rounded-full text-sm transition-all duration-300 whitespace-nowrap">
            View All
          </a>
        </div>
          </>
        )}
      </div>
    </div>
  );
}
