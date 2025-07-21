import HeaderUtility from './HeaderUtility';

export default function StickyHeaderGeneric() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 shadow overflow-x-hidden">
      <div className="mx-auto max-w-[1500px] px-4">
        <HeaderUtility />
      </div>
    </div>
  );
}