import HeaderUtility from '../components/layout/HeaderUtility';
import MainNavbar from '../components/layout/MainNavbar';
import SubNavbar from '../components/layout/SubNavbar';
import ProductGrid from '../components/home/ProductGrid';
import SidebarCategories from '../components/home/SidebarCategories';
import NewsletterBanner from '../components/home/NewsletterBanner';
import EcommerceFooter from '../components/layout/EcommerceFooter';

export default function Home() {
  return (
    <div className="bg-white text-gray-900 dark:bg-gray-900 dark:text-white">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
      <div className="flex max-w-7xl mx-auto p-4">
        <SidebarCategories />
        <ProductGrid />
      </div>
      <NewsletterBanner />
      <EcommerceFooter />
    </div>
  );
}
