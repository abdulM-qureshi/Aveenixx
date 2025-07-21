import HeaderUtility from './HeaderUtility';
import MainNavbar from './MainNavbar';
import SubNavbar from './SubNavbar';

export default function StickyHeaderFull() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow overflow-x-hidden">
      <div className="mx-auto max-w-[1500px] px-4">
        <HeaderUtility />
        <MainNavbar />
        <SubNavbar />
      </div>
    </div>
  );
}
