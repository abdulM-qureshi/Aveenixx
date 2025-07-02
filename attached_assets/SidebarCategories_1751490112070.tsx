export default function SidebarCategories() {
  return (
    <div className="w-1/4 pr-4 space-y-2 hidden lg:block">
      <ul className="space-y-1">
        {['Athletic Shoes', 'Leather Shoes', 'Boots', 'Loafers', 'High Heels', 'Sneakers'].map((item, index) => (
          <li key={index} className="hover:underline">{item}</li>
        ))}
      </ul>
    </div>
  );
}
