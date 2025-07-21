import HeaderUtility from './HeaderUtility';
import MainNavbar from './MainNavbar';
import SubNavbar from './SubNavbar';

interface StickyHeaderProps {
  showSearch?: boolean;
  showEcommerceActions?: boolean;
  showProductCategories?: boolean;
  subtitle?: string;
  customSubNavContent?: React.ReactNode;
}

export default function StickyHeader({ 
  showSearch = true, 
  showEcommerceActions = true, 
  showProductCategories = true,
  subtitle = "Express",
  customSubNavContent
}: StickyHeaderProps) {
  return (
    <div className="sticky top-0 z-50 w-full bg-white dark:bg-gray-900 shadow">
      <HeaderUtility />
      <MainNavbar 
        showSearch={showSearch} 
        showEcommerceActions={showEcommerceActions} 
        subtitle={subtitle} 
      />
      <SubNavbar 
        showProductCategories={showProductCategories} 
        customContent={customSubNavContent} 
      />
    </div>
  );
}