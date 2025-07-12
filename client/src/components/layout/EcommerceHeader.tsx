import { Link } from "wouter";

export default function EcommerceHeader() {
  return (
    <header className="p-4 bg-white shadow-md text-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Aveenix</h1>
        <nav>
          <Link href="/" className="mx-2">Home</Link>
          <Link href="/cart" className="mx-2">Cart</Link>
        </nav>
      </div>
    </header>
  );
}