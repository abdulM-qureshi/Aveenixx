import HeaderUtility from "@/components/layout/HeaderUtility";
import MainNavbar from "@/components/layout/MainNavbar";
import SubNavbar from "@/components/layout/SubNavbar";
import Footer from "@/components/layout/Footer";
import SidebarCategories from "@/components/home/SidebarCategories";
import ProductGrid from "@/components/home/ProductGrid";
import NewsletterBanner from "@/components/home/NewsletterBanner";

export default function Home() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6">
          <SidebarCategories />
          <ProductGrid />
        </div>
      </div>
      <NewsletterBanner />
      <Footer />
    </div>
  );
}
