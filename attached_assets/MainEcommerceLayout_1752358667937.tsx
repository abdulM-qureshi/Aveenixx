import EcommerceHeader from "./EcommerceHeader";
import EcommerceFooter from "./EcommerceFooter";

export default function MainEcommerceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <EcommerceHeader />
      <main className="flex-1">{children}</main>
      <EcommerceFooter />
    </div>
  );
}