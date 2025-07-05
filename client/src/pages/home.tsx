import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";

export default function Home() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
      <div className="mx-auto px-2 md:px-4 py-3 md:py-5" style={{ maxWidth: '1500px' }}>
        <div className="flex gap-8">
          <SidebarCategories />
          <ProductGrid />
        </div>
      </div>
      <Footer />
    </div>
  );
}
