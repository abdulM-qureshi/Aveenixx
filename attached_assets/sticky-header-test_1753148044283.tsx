import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface Category {
  id: string;
  name: string;
}

export default function StickyHeaderTest() {
  const [categories, setCategories] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetch('/api/categories');
        const raw = await res.json();
        const names = [...new Set(raw.map((cat: Category) => cat.name))].sort();
        setCategories(names);
      } catch (err) {
        console.error('Category fetch failed:', err);
      }
    };

    loadCategories();
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black">
      <header className="sticky top-0 z-50 bg-white dark:bg-zinc-900 shadow">
        <div className="flex justify-between items-center px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Aveenix</h1>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            {menuOpen ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide Categories
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show Categories
              </>
            )}
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {menuOpen && (
          <aside className="w-64 p-4 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
            <h2 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Categories</h2>
            <ul className="space-y-2 max-h-[80vh] overflow-y-auto pr-2">
              {categories.map((name, idx) => (
                <li
                  key={idx}
                  className="text-sm text-zinc-700 dark:text-zinc-200 hover:text-primary cursor-pointer"
                >
                  {name}
                </li>
              ))}
            </ul>
          </aside>
        )}

        <main className="flex-1 transition-all duration-300 p-4">
          <section
            className={\`rounded-xl overflow-hidden transition-all duration-300 \${menuOpen ? 'h-60' : 'h-80'} bg-gradient-to-r from-yellow-400 to-yellow-300 flex items-center justify-center text-white font-bold text-2xl\`}
          >
            Hero Banner
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">
              Deals of the Day
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg h-32">Product 1</div>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg h-32">Product 2</div>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg h-32">Product 3</div>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg h-32">Product 4</div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
