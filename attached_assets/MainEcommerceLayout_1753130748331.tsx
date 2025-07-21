import StickyHeader from './StickyHeader';

export default function MainEcommerceLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <StickyHeader />
      <main className="flex-1 pt-[104px] px-3 md:px-4 max-w-full md:max-w-[1500px] mx-auto">
        {children}
      </main>
    </div>
  );
}
