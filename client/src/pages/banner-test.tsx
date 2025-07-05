import { useState, useEffect } from "react";
import HeaderUtility from "@/components/layout/HeaderUtility";
import StickyHeader from "@/components/home/StickyHeader";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";

const banners = [
  {
    id: 1,
    title: "Summer Electronics Sale",
    subtitle: "Up to 70% Off",
    description: "Get the latest gadgets at unbeatable prices",
    buttonText: "Shop Now",
    buttonLink: "#",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
    gradient: "from-blue-600 to-purple-600"
  },
  {
    id: 2,
    title: "Fashion Week Special",
    subtitle: "New Arrivals",
    description: "Discover the latest trends in fashion",
    buttonText: "Explore",
    buttonLink: "#",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    id: 3,
    title: "Home & Garden",
    subtitle: "Transform Your Space",
    description: "Beautiful furniture and decor for every room",
    buttonText: "Browse",
    buttonLink: "#",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=400",
    gradient: "from-green-500 to-teal-500"
  }
];

function TestBannerCarousel({ height }: { height: string }) {
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="relative mb-8 rounded-xl overflow-hidden shadow-lg">
      <div className={`relative ${height}`}>
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentBanner ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="relative h-full">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
              
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-75`}></div>
              
              {/* Content */}
              <div className="absolute inset-0 flex items-center justify-center md:justify-start md:pl-12">
                <div className="text-center md:text-left text-white max-w-lg">
                  <h1 className="text-3xl md:text-5xl font-bold mb-2">
                    {banner.title}
                  </h1>
                  <h2 className="text-xl md:text-2xl font-semibold mb-4 text-yellow-300">
                    {banner.subtitle}
                  </h2>
                  <p className="text-lg mb-6 opacity-90">
                    {banner.description}
                  </p>
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full transition-colors transform hover:scale-105">
                    {banner.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevBanner}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all"
      >
        ←
      </button>
      <button
        onClick={nextBanner}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-all"
      >
        →
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentBanner(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentBanner ? 'bg-yellow-400' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function BannerTest() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      {/* Header Section */}
      <div className="sticky top-0 z-50">
        <HeaderUtility />
        <StickyHeader />
      </div>
      
      {/* Main Content */}
      <div className="mx-auto px-4 py-6 md:py-8" style={{ maxWidth: '1900px' }}>
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Banner Height Test - Side by Side Comparison</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Compare banner heights to find the perfect match with the sidebar. Look at how the banner aligns with the bottom of the sidebar categories.
          </p>
        </div>

        <div className="space-y-16">
          
          {/* Current vs Option 1 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <div className="flex gap-6">
                <SidebarCategories />
                <div className="flex-1">
                  <h2 className="text-lg font-bold mb-4 bg-red-100 dark:bg-red-900 p-3 rounded text-center">
                    CURRENT: Too Tall
                  </h2>
                  <TestBannerCarousel height="h-[18rem] sm:h-[20rem] md:h-[22rem] lg:h-[28rem]" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex gap-6">
                <SidebarCategories />
                <div className="flex-1">
                  <h2 className="text-lg font-bold mb-4 bg-green-100 dark:bg-green-900 p-3 rounded text-center">
                    OPTION 1: Reduced
                  </h2>
                  <TestBannerCarousel height="h-[17rem] sm:h-[19rem] md:h-[21rem] lg:h-[26rem]" />
                </div>
              </div>
            </div>
          </div>

          {/* Option 2 vs Option 3 */}
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <div className="flex gap-6">
                <SidebarCategories />
                <div className="flex-1">
                  <h2 className="text-lg font-bold mb-4 bg-blue-100 dark:bg-blue-900 p-3 rounded text-center">
                    OPTION 2: More Reduced
                  </h2>
                  <TestBannerCarousel height="h-[16.5rem] sm:h-[18.5rem] md:h-[20.5rem] lg:h-[25rem]" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex gap-6">
                <SidebarCategories />
                <div className="flex-1">
                  <h2 className="text-lg font-bold mb-4 bg-purple-100 dark:bg-purple-900 p-3 rounded text-center">
                    OPTION 3: Most Reduced
                  </h2>
                  <TestBannerCarousel height="h-[16rem] sm:h-[18rem] md:h-[20rem] lg:h-[24rem]" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}