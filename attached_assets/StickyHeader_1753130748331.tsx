import HeaderUtility from './HeaderUtility';
import MainNavbar from './MainNavbar';
import SubNavbar from './SubNavbar';

export default function StickyHeader() {
  return (
    <div className="sticky top-0 z-50 w-full bg-white shadow">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
    </div>
  );
}
