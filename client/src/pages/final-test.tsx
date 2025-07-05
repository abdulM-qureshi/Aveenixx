import { useState, useEffect } from "react";
import HeaderUtility from "@/components/layout/HeaderUtility";
import StickyHeader from "@/components/home/StickyHeader";
import SidebarCategories from "@/components/home/SidebarCategories";

const banners = [
  {
    id: 1,
    title: "Summer Electronics Sale",
    subtitle: "Up to 70% Off",
    description: "Get the latest gadgets at unbeatable prices",
    buttonText: "Shop Now",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
    gradient: "from-blue-600 to-purple-600"
  },
  {
    id: 2,
    title: "Home & Garden",
    subtitle: "Transform Your Space",
    description: "Beautiful furniture and decor for every room",
    buttonText: "Browse",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
    gradient: "from-green-500 to-teal-500"
  }
];

function Banner({ height, label }: { height: string; label: string }) {
  const [current, setCurrent] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const banner = banners[current];

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg">
      <div className={`relative ${height}`}>
        <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-75`}></div>
        
        <div className="absolute inset-0 flex items-center justify-start pl-12">
          <div className="text-left text-white max-w-lg">
            <h1 className="text-4xl font-bold mb-2">{banner.title}</h1>
            <h2 className="text-xl font-semibold mb-4 text-yellow-300">{banner.subtitle}</h2>
            <p className="text-lg mb-6 opacity-90">{banner.description}</p>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full">
              {banner.buttonText}
            </button>
          </div>
        </div>
        
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded font-bold">
          {label}
        </div>
      </div>
    </div>
  );
}

export default function FinalTest() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <div className="sticky top-0 z-50">
        <HeaderUtility />
        <StickyHeader />
      </div>
      
      <div className="mx-auto px-4 py-8" style={{ maxWidth: '1900px' }}>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          
          <div className="flex gap-6">
            <SidebarCategories />
            <div className="flex-1">
              <Banner height="h-[17.75rem] sm:h-[19.75rem] md:h-[21.75rem] lg:h-[27.25rem]" label="CURRENT" />
            </div>
          </div>

          <div className="flex gap-6">
            <SidebarCategories />
            <div className="flex-1">
              <Banner height="h-[17rem] sm:h-[19rem] md:h-[21rem] lg:h-[26rem]" label="OPTION 1" />
            </div>
          </div>

          <div className="flex gap-6">
            <SidebarCategories />
            <div className="flex-1">
              <Banner height="h-[16.5rem] sm:h-[18.5rem] md:h-[20.5rem] lg:h-[25rem]" label="OPTION 2" />
            </div>
          </div>

          <div className="flex gap-6">
            <SidebarCategories />
            <div className="flex-1">
              <Banner height="h-[16rem] sm:h-[18rem] md:h-[20rem] lg:h-[24rem]" label="OPTION 3" />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}