import StickyHeaderFull from './StickyHeaderFull';
import StickyHeaderGeneric from './StickyHeaderGeneric';

export default function MainEcommerceLayout({ children, layoutType = 'full' }) {
  const isFull = layoutType === 'full';

  return (
    <div className="min-h-screen">
      {isFull ? <StickyHeaderFull /> : <StickyHeaderGeneric />}
      <main className={`${isFull ? 'pt-[104px]' : 'pt-[24px]'} px-3 md:px-4 max-w-full md:max-w-[1500px] mx-auto`}>
        {children}
      </main>
    </div>
  );
}
