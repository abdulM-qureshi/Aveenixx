import HeaderUtility from './HeaderUtility';
import MainNavbar from './MainNavbar';
import SubNavbar from './SubNavbar';

export default function StickyHeaderFull() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow">
      <HeaderUtility />
      <MainNavbar />
      <SubNavbar />
    </div>
  );
}
